#!/usr/bin/env python3
"""Prépare et vérifie la publication de BabelFishAI sur le Chrome Web Store et Firefox Add-ons.

  stores.py preparer [--ref vX.Y.Z] [--depuis vA.B.C]
      Contrôle les deux archives de dist/ contre le code de <ref>, tire les descriptions des
      README, rédige les notes aux testeurs de Mozilla et fabrique la page de copie.
  stores.py verifier [X.Y.Z]
      Compare ce qui est en ligne à ce qui était prévu.

Tout se passe dans le dépôt qui contient ce script ; le résultat va dans
dist/publication-<version>/, ignoré par git. Bibliothèque standard seulement.
Code de sortie 0 : tout est bon ; 1 : un contrôle a échoué ; 2 (verifier) : pas encore en ligne
partout.
"""

import argparse
import hashlib
import html
import io
import json
import re
import subprocess  # nosec B404 : seul git est lancé, sans shell
import sys
import urllib.request
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ID_CHROME = "aahodplbenfmijbeahnhoklpdnmfdmbk"
ID_FIREFOX = "babelfishai@jls42.org"
FICHE_CHROME = f"https://chromewebstore.google.com/detail/{ID_CHROME}?hl="
API_FIREFOX = f"https://addons.mozilla.org/api/v5/addons/addon/{ID_FIREFOX}/"
SKILL = Path(__file__).resolve().parent.parent
MODELES = SKILL / "assets"
DEPOT = SKILL.parents[2]
DIST = DEPOT / "dist"
MANIFESTS = {"chrome": "manifest.json", "firefox": "manifest.firefox.json"}
POLYFILL = "src/lib/browser-polyfill.min.js"
# build.sh retire ce fichier du paquet Chrome : il n'est déclaré que dans manifest.firefox.json
ABSENTS_DE_CHROME = {"src/shortcut-guard.js"}
NOMS = {
    "fr": "Français (langue par défaut)",
    "en": "Anglais",
    "ar": "Arabe",
    "de": "Allemand",
    "es": "Espagnol",
    "hi": "Hindi",
    "it": "Italien",
    "ja": "Japonais",
    "ko": "Coréen",
    "nl": "Néerlandais",
    "pl": "Polonais",
    "pt": "Portugais",
    "ro": "Roumain",
    "sv": "Suédois",
    "zh": "Chinois",
}
# Le store découpe ces deux langues par région, le dépôt non
REGIONS = {"pt": ["pt-BR", "pt-PT"], "zh": ["zh-CN", "zh-TW"]}


def arreter(message):
    """Affiche l'erreur et sort avec le code 1."""
    sys.exit(f"ERREUR : {message}")


def git(*args):
    """Sortie brute d'une commande git lancée dans le dépôt."""
    resultat = subprocess.run(["git", "-C", str(DEPOT), *args], capture_output=True, check=False)  # nosec B603 B607
    if resultat.returncode:
        arreter(f"git {' '.join(args)} : {resultat.stderr.decode().strip()}")
    return resultat.stdout


def git_texte(*args):
    """Même chose, décodée."""
    return git(*args).decode()


def telecharger(url):
    """Contenu d'une page publique, en https seulement."""
    if not url.startswith("https://"):
        arreter(f"adresse refusée : {url}")
    with urllib.request.urlopen(url, timeout=30) as reponse:  # nosec B310 : https vérifié
        return reponse.read()


def norme(texte):
    """Texte aux espaces près : les stores ne gardent pas les tabulations."""
    return re.sub(r"\s+", " ", texte).strip()


def sans_balises(extrait):
    """Texte d'un extrait HTML."""
    return html.unescape(re.sub(r"<[^>]+>", "", extrait))


# ---------- Descriptions tirées des README ----------


def sans_markdown(texte):
    """Retire images, liens, gras et code."""
    texte = re.sub(r'<img[^>]*alt="([^"]*)"[^>]*>', r"\1", texte)
    texte = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", texte)
    return re.sub(r"\*\*|`", "", texte).replace("\\_", "_").strip()


def hors_fiche(ligne):
    """Images, badges, sélecteur de langues, trait de tableau et lien du site officiel (les stores
    ont un champ à part pour lui)."""
    return (
        not ligne
        or ligne.startswith(("[![", "![", "<img", "[🇸🇦"))
        or re.match(r"\|\s*:?-", ligne) is not None
        or (ligne.startswith("**") and "](https://babelfishai.jls42.org" in ligne)
    )


def convertir(ligne):
    """Lignes de la fiche pour une ligne du README.

    Ligne vide après un titre ou un paragraphe, aucune après une puce, une ligne de tableau ou un
    titre de section : c'est la présentation des fiches depuis la première publication.
    """
    if hors_fiche(ligne):
        return []
    if ligne.startswith("## "):
        return [sans_markdown(ligne[3:])]
    if ligne.startswith("|"):
        return ["\t".join(sans_markdown(cellule) for cellule in ligne.strip("|").split("|"))]
    if ligne.startswith("- ") and not re.fullmatch(r"- \*\*[^*]+\*\*\s*:?", ligne):
        return [sans_markdown(ligne[2:])]
    return [sans_markdown(re.sub(r"^(# |- )", "", ligne)), ""]


def description(markdown, nom):
    """Du titre à la fin de la liste des langues (section 🌐), sans mise en forme."""
    extrait = re.search(r"^# .*?^## [^\n]*🌐.*?(?=^## )", markdown, re.MULTILINE | re.DOTALL)
    if not extrait:
        arreter(f"{nom} : titre ou section des langues (🌐) introuvable, structure du README changée")
    lignes = []
    for ligne in extrait.group(0).split("\n"):
        lignes += convertir(ligne.strip())
    return "\n".join(lignes).strip()


def controler_descriptions(textes):
    """Toutes les langues ont autant de lignes que le français, et plus aucune mise en forme."""
    attendu = textes["fr"].count("\n")
    for langue, texte in textes.items():
        if texte.count("\n") != attendu:
            arreter(f"description {langue} : {texte.count(chr(10)) + 1} lignes au lieu de {attendu + 1}")
        reste = re.search(r".{0,20}(\*\*|\]\(|<img|\\_).{0,20}", texte)
        if reste:
            arreter(f"description {langue} : mise en forme restante « {reste.group(0)} »")


def descriptions(ref):
    """Description de chaque langue, le français d'abord."""
    textes = {}
    fichiers = git_texte("ls-tree", "--name-only", ref).split("\n")
    for langue in NOMS:
        nom = "README.md" if langue == "fr" else f"README-{langue}.md"
        if nom in fichiers:
            textes[langue] = description(git_texte("show", f"{ref}:{nom}"), nom)
    inconnues = {f for f in fichiers if re.fullmatch(r"README-\w+\.md", f)} - {f"README-{x}.md" for x in textes}
    if inconnues:
        arreter(f"langue à ajouter dans NOMS : {', '.join(sorted(inconnues))}")
    controler_descriptions(textes)
    return textes


# ---------- Archives ----------


def dossier_publication(version):
    """Où vont la page, les textes et une copie des archives."""
    return DIST / f"publication-{version}"


def fichiers_zip(donnees):
    """Nom et contenu de chaque fichier d'une archive."""
    with zipfile.ZipFile(io.BytesIO(donnees)) as archive:
        return {nom: archive.read(nom) for nom in archive.namelist() if not nom.endswith("/")}


def code(ref):
    """Fichiers du dépôt qui entrent dans les archives."""
    chemins = ["src", "images", "_locales", *MANIFESTS.values()]
    return fichiers_zip(git("archive", "--format=zip", ref, *chemins))


def lire_version(source):
    """Version, la même dans les deux manifests."""
    versions = {json.loads(source[m])["version"] for m in MANIFESTS.values()}
    if len(versions) != 1:
        arreter(f"versions différentes entre les deux manifests : {versions}")
    return versions.pop()


def contenu_prevu(source, navigateur):
    """Ce que build.sh doit mettre dans l'archive : le code, et un seul manifest."""
    exclus = set(MANIFESTS.values())
    if navigateur == "chrome":
        exclus |= ABSENTS_DE_CHROME
    prevu = {nom: contenu for nom, contenu in source.items() if nom not in exclus}
    prevu["manifest.json"] = source[MANIFESTS[navigateur]]
    return prevu


def controler_archive(chemin, source, navigateur):
    """L'archive contient exactement le code publié. Rend son nombre de fichiers."""
    if not chemin.exists():
        arreter(f"archive absente : {chemin} (lancer ./scripts/build.sh all, avec un dist/ vide)")
    paquet = fichiers_zip(chemin.read_bytes())
    prevu = contenu_prevu(source, navigateur)
    ecarts = sorted(n for n in prevu.keys() | paquet.keys() if prevu.get(n) != paquet.get(n))
    if ecarts:
        arreter(f"{chemin.name} ne correspond pas au code : {', '.join(ecarts[:8])}")
    return len(paquet)


# ---------- Notes aux testeurs de Mozilla ----------


def droits(source):
    """Toutes les permissions du manifest Firefox."""
    manifest = json.loads(source[MANIFESTS["firefox"]])
    cles = ("permissions", "host_permissions", "optional_permissions", "optional_host_permissions")
    return {droit for cle in cles for droit in manifest.get(cle, [])}


def fichiers_changes(ref, depuis):
    """Fichiers de l'extension modifiés, ceux de _locales regroupés."""
    changes = git_texte("diff", "--name-only", depuis, ref, "--", "src", "images", "_locales").split()
    liste = [f for f in changes if not f.startswith("_locales/")]
    if len(liste) < len(changes):
        liste.append(f"messages in {len(changes) - len(liste)} _locales files")
    return ", ".join(liste) or "none"


def permissions_changees(source, avant):
    """Ce qui a changé dans les permissions, vide si rien."""
    ajoutes, retires = droits(source) - droits(avant), droits(avant) - droits(source)
    if ajoutes or retires:
        return f"PERMISSIONS CHANGED: added {sorted(ajoutes)}, removed {sorted(retires)}"
    return ""


def notes_testeurs(version, ref, depuis):
    """Texte pour Mozilla, et vrai si ni les permissions ni la bibliothèque n'ont changé."""
    source, avant = code(ref), code(depuis)
    permissions = permissions_changees(source, avant)
    meme_biblio = avant.get(POLYFILL) == source[POLYFILL]
    texte = (MODELES / "notes-testeurs.txt").read_text(encoding="utf8").format(
        version=version,
        sha256=hashlib.sha256(source[POLYFILL]).hexdigest(),
        avant=depuis.lstrip("v"),
        changements=fichiers_changes(ref, depuis),
        permissions=permissions or "Same permissions",
        bibliotheque="same library" if meme_biblio else "LIBRARY CHANGED, update the links above",
    )
    return texte, meme_biblio and not permissions


# ---------- Page de copie ----------


def bloc(identifiant, nom, texte, langue="fr"):
    """Une ligne de la page : un nom et son bouton « Copier »."""
    sens = "rtl" if langue == "ar" else "ltr"
    nom = html.escape(nom)
    return (
        f'<li id="l-{identifiant}"><span class="n">{nom}</span>'
        f'<button type="button" data-l="{identifiant}">Copier</button><span class="e" role="status"></span>'
        f'<textarea id="t-{identifiant}" lang="{langue}" dir="{sens}" readonly aria-label="{nom}">'
        f"{html.escape(texte)}</textarea></li>"
    )


def page(dossier, version, textes, notes):
    """Page de copie ; `textes` est vide quand il n'y a aucune description à coller."""
    etape = "Les descriptions n’ont pas changé depuis la version précédente : rien à coller."
    firefox = [bloc("ff-paquet", "Chemin du paquet", str(dossier / f"babelfishai-{version}-firefox.zip"))]
    if textes:
        etape = (
            "Sur la fiche du store, choisis une langue, clique ici sur « Copier », puis remplace toute "
            "la description (Ctrl+A, Ctrl+V). Refais-le pour chaque langue."
        )
        firefox.append(bloc("ff-description", "Description (anglais)", textes["en"], "en"))
    firefox += [bloc(f"ff-{fichier}", nom, texte, langue) for fichier, nom, texte, langue in notes]
    valeurs = {
        "VERSION": version,
        "PAQUET_CHROME": bloc("cws-paquet", "Chemin du paquet", str(dossier / f"babelfishai-{version}-chrome.zip")),
        "ETAPE_FICHES": etape,
        "FICHES_CHROME": "\n".join(bloc(langue, NOMS[langue], texte, langue) for langue, texte in textes.items()),
        "FIREFOX": "\n".join(firefox),
    }
    modele = (MODELES / "page.html").read_text(encoding="utf8")
    return re.sub(r"\{\{(\w+)\}\}", lambda trouve: valeurs[trouve.group(1)], modele)


# ---------- preparer ----------


def version_precedente(ref, version):
    """Étiquette de la version d'avant."""
    for etiquette in git_texte("tag", "--merged", ref, "--sort=-v:refname").split():
        if etiquette != f"v{version}":
            return etiquette
    return arreter("version précédente introuvable, la donner avec --depuis")


def lire_notes(dossier):
    """Notes à copier : celles des testeurs, puis les notes de version déjà rédigées."""
    notes = []
    for fichier, nom, langue in (
        ("notes-testeurs", "Notes aux testeurs (anglais)", "en"),
        ("notes-version-fr", "Notes de version, français", "fr"),
        ("notes-version-en", "Notes de version, English (US)", "en"),
    ):
        chemin = dossier / f"{fichier}.txt"
        if chemin.exists():
            notes.append((fichier, nom, chemin.read_text(encoding="utf8").strip(), langue))
        else:
            print(f"  MANQUE : {chemin} (à rédiger, puis relancer)")
    return notes


def copier_archives(source, version, ref, dossier):
    """Contrôle les deux archives de dist/ et les copie dans le dossier de publication."""
    for navigateur in MANIFESTS:
        archive = DIST / f"babelfishai-{version}-{navigateur}.zip"
        nombre = controler_archive(archive, source, navigateur)
        print(f"  archive {navigateur} : {nombre} fichiers, identiques au code de {ref}")
        dossier.mkdir(parents=True, exist_ok=True)
        (dossier / archive.name).write_bytes(archive.read_bytes())


def ecrire_descriptions(textes, dossier):
    """Un fichier par langue, relu par « verifier »."""
    (dossier / "descriptions").mkdir(exist_ok=True)
    for langue, texte in textes.items():
        (dossier / "descriptions" / f"{langue}.txt").write_text(texte + "\n", encoding="utf8")


def preparer(args):
    """Contrôle les archives et remplit le dossier de publication."""
    ref = args.ref or git_texte("describe", "--tags", "--abbrev=0").strip()
    source = code(ref)
    version = lire_version(source)
    depuis = args.depuis or version_precedente(ref, version)
    dossier = dossier_publication(version)
    print(f"BabelFishAI {version} ({ref}), comparée à {depuis}")

    copier_archives(source, version, ref, dossier)

    textes = descriptions(ref)
    ecrire_descriptions(textes, dossier)
    avant = description(git_texte("show", f"{depuis}:README.md"), f"README.md de {depuis}")
    a_coller = args.toutes or avant != textes["fr"]
    suite = "à coller sur les fiches" if a_coller else f"texte français inchangé depuis {depuis}, rien à coller"
    print(f"  descriptions : {len(textes)} langues, {suite}")

    testeurs, sans_surprise = notes_testeurs(version, ref, depuis)
    (dossier / "notes-testeurs.txt").write_text(testeurs, encoding="utf8")
    if not sans_surprise:
        print("  ATTENTION : permissions ou bibliothèque modifiées, voir notes-testeurs.txt")
    etat = {"version": version, "ref": ref, "depuis": depuis, "descriptions_a_coller": a_coller}
    (dossier / "publication.json").write_text(json.dumps(etat, indent=2) + "\n", encoding="utf8")
    sortie = dossier / "publication.html"
    sortie.write_text(page(dossier, version, textes if a_coller else {}, lire_notes(dossier)), encoding="utf8")
    print(f"Page à ouvrir : {sortie}")


# ---------- verifier ----------


def ecarts_firefox(public, notre):
    """Fichiers qui diffèrent. Mozilla signe le paquet et réécrit la présentation du manifest, pas
    son contenu."""
    ecarts = [n for n in notre if n != "manifest.json" and notre[n] != public.get(n)]
    ecarts += [n for n in public if n not in notre and not n.startswith("META-INF/")]
    if json.loads(public["manifest.json"]) != json.loads(notre["manifest.json"]):
        ecarts.append("manifest.json")
    return ecarts


def paquet_firefox_conforme(dossier, version, url):
    """Vrai si le paquet que Mozilla distribue contient notre code."""
    notre = fichiers_zip((dossier / f"babelfishai-{version}-firefox.zip").read_bytes())
    ecarts = ecarts_firefox(fichiers_zip(telecharger(url)), notre)
    print(f"  paquet public : {'DIFFÉRENT, ' + ', '.join(ecarts[:5]) if ecarts else 'identique au nôtre'}")
    return not ecarts


def verifier_firefox(dossier, version, anglais):
    """Vrai si la version, le paquet et la description publics sont ceux prévus."""
    fiche = json.loads(telecharger(API_FIREFOX))
    publiee = fiche["current_version"]
    if publiee["version"] != version:
        print(f"Firefox : {publiee['version']} en ligne, la {version} n'est pas la version publique")
        return False
    print(f"Firefox : {version} en ligne")
    conforme = paquet_firefox_conforme(dossier, version, publiee["file"]["url"])
    print(f"  notes de version : {', '.join(publiee['release_notes'] or {}) or 'AUCUNE'}")
    if anglais is None:
        return conforme
    a_jour = norme(sans_balises(next(iter((fiche["description"] or {}).values()), ""))) == anglais
    print(f"  description : {'à jour' if a_jour else 'DIFFÉRENTE du texte prévu'}")
    return a_jour and conforme


def fiche_chrome(langue):
    """Version et description publiques dans une langue."""
    contenu = telecharger(FICHE_CHROME + langue).decode()
    version = re.search(r">(\d\.\d+\.\d{1,3})<", contenu)
    texte = re.search(r"<p>(Babel Fish AI.*?)</p>", contenu, re.DOTALL)
    return version and version.group(1), norme(sans_balises(texte.group(1))) if texte else ""


def etat_chrome(langue, version, prevu):
    """État d'une langue, en clair."""
    publiee, texte = fiche_chrome(langue)
    if publiee != version:
        return f"{publiee} en ligne, la {version} n'est pas la version publique"
    if not prevu or texte == prevu[langue[:2]]:
        return "à jour"
    return "affiche le français" if texte == prevu["fr"] else "description DIFFÉRENTE du texte prévu"


def verifier_chrome(version, prevu):
    """Vrai si toutes les langues sont à jour."""
    langues = [region for langue in NOMS for region in REGIONS.get(langue, [langue])]
    par_etat = {}
    with ThreadPoolExecutor(5) as executeur:
        for langue, etat in executeur.map(lambda x: (x, etat_chrome(x, version, prevu)), langues):
            par_etat.setdefault(etat, []).append(langue)
    print("Chrome :")
    for etat, concernees in par_etat.items():
        print(f"  {etat} : {', '.join(concernees)}")
    return set(par_etat) == {"à jour"}


def verifier(args):
    """Compare les deux stores au dossier de publication."""
    version = args.version or lire_version(code("HEAD"))
    dossier = dossier_publication(version)
    if not (dossier / "publication.json").exists():
        arreter(f"{dossier} absent : lancer d'abord « preparer » pour la {version}")
    etat = json.loads((dossier / "publication.json").read_text(encoding="utf8"))
    prevu = {}
    if etat["descriptions_a_coller"]:
        prevu = {f.stem: norme(f.read_text(encoding="utf8")) for f in (dossier / "descriptions").glob("*.txt")}
    firefox = verifier_firefox(dossier, version, prevu.get("en"))
    chrome = verifier_chrome(version, prevu)
    sys.exit(0 if firefox and chrome else 2)


def lire_arguments():
    """Ligne de commande."""
    analyseur = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    actions = analyseur.add_subparsers(dest="action", required=True)
    action = actions.add_parser("preparer")
    action.add_argument("--ref", help="étiquette ou commit publié (défaut : dernière étiquette)")
    action.add_argument("--depuis", help="version précédente (défaut : l'étiquette d'avant)")
    action.add_argument("--toutes", action="store_true", help="proposer les descriptions même inchangées")
    action.set_defaults(lancer=preparer)
    action = actions.add_parser("verifier")
    action.add_argument("version", nargs="?", help="défaut : la version des manifests")
    action.set_defaults(lancer=verifier)
    return analyseur.parse_args()


if __name__ == "__main__":
    arguments = lire_arguments()
    arguments.lancer(arguments)
