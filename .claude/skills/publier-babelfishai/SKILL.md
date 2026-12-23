---
name: publier-babelfishai
description: Publie une version de l'extension BabelFishAI sur le Chrome Web Store et Firefox Add-ons. Contrôle les paquets, prépare une page avec un bouton « Copier » par langue pour les fiches, envoie la version à Mozilla par Claude in Chrome, puis vérifie ce qui est en ligne. À utiliser dès que l'utilisateur parle de publier, sortir, livrer ou envoyer BabelFishAI (ou « Babel Fish », « l'extension ») sur un store, de mettre à jour les fiches ou descriptions des stores, de la page à copier-coller, ou de savoir si une version est passée chez Google ou Mozilla, même sans citer ce skill.
---

# Publier BabelFishAI

But : demander au propriétaire un minimum de gestes. Firefox : Claude fait tout. Chrome : Chrome interdit à toute extension, Claude in Chrome compris, de lire ou de cliquer sur les pages de son store (« The extensions gallery cannot be scripted », même connecté, constaté à chaque essai pour la 1.3.0). Le propriétaire colle donc les textes lui-même, avec une page où tout est prêt. Ne pas réessayer ni chercher de contournement : lui donner la page tout de suite. L'API officielle sait envoyer un paquet, pas modifier une description.

Il faut `git` et `python3`, sans paquet à installer. Claude in Chrome ne sert qu'à l'envoi à Mozilla ; sans lui, la page de copie contient aussi les textes pour Firefox.

## Accords à obtenir

Publier est visible par tous et ne se reprend pas. Il faut un accord explicite dans la conversation en cours pour : fusionner la PR de version, envoyer à Mozilla, accepter un accord ou des conditions. Une demande claire comme « publie la nouvelle version » vaut pour l'ensemble de la version nommée, pas pour les conditions de Mozilla. Le propriétaire se connecte lui-même : ne jamais saisir de mot de passe ni de code.

## 1. Sortir la version

Suivre « Publication » dans le `CLAUDE.md` du dépôt, qui fait foi : branche `release/vX.Y.Z`, version dans les deux manifests, README traduits, PR, fusion, étiquette, release GitHub.

À vérifier dans les traductions, car `--verifier` ne le voit pas : les dates restées au format français, ambiguës en anglais (01/04/2027), trouvées sur la 1.3.0.

Avant de publier, essayer le contenu exact des deux archives avec `tests/e2e/voice.mjs` (mode d'emploi dans le `CLAUDE.md` ; appels payants, donc accord).

## 2. Préparer la publication

Se placer sur l'étiquette publiée, retirer les archives de cette version si elles existent (`build.sh` complète une archive au lieu de la refaire), puis :

```bash
./scripts/build.sh all
python3 "${CLAUDE_SKILL_DIR}/scripts/stores.py" preparer
```

Le résultat va dans `dist/publication-<version>/`, ignoré par git : ces fichiers contiennent des chemins de la machine et n'ont rien à faire dans un commit. Le script :

- refuse une archive qui ne correspond pas octet pour octet au code de l'étiquette ;
- tire la description de chaque langue du README traduit, sans mise en forme ;
- indique s'il y a quelque chose à coller : rien si le texte français n'a pas changé depuis la version précédente ;
- rédige `notes-testeurs.txt` pour Mozilla et prévient si les permissions ou la bibliothèque ont changé (il faut alors justifier la permission sur les deux stores) ;
- fabrique `publication.html`, la page de copie.

Rédiger ensuite `notes-version-fr.txt` et `notes-version-en.txt` dans ce dossier, puis relancer la commande pour les ajouter à la page. Une phrase sur ce qu'il faut savoir, puis des puces qui disent ce qui change pour l'utilisateur, sans jargon. Finir par « Aucune permission nouvelle. » si c'est vrai.

Une erreur sur la structure du README veut dire que sa présentation a changé : corriger la conversion dans le script, pas le texte à la main.

## 3. Firefox

Lire `${CLAUDE_SKILL_DIR}/references/firefox.md` et faire l'envoi dans le navigateur.

## 4. Chrome

Ouvrir `publication.html` dans le navigateur du propriétaire (`xdg-open` sous Linux, `open` sous macOS, `start` sous Windows), puis lui donner ces étapes et rien de plus :

1. Dans « Package », importer le paquet (la page a un bouton pour copier son chemin).
2. Pour chaque langue : la choisir sur la fiche, « Copier » dans la page, puis Ctrl+A et Ctrl+V dans la description. Toutes les langues doivent être à jour. Si l'une manque dans le menu du store, la passer.
3. Enregistrer, puis envoyer pour examen, une seule fois, quand toutes les langues sont collées.

Proposer de guider sur capture d'écran si un bouton n'est pas là où on le dit. Demander si la publication est automatique après l'examen : si elle est différée, il faudra cliquer sur « Publier » dans les 30 jours.

## 5. Vérifier en ligne

```bash
python3 "${CLAUDE_SKILL_DIR}/scripts/stores.py" verifier
```

Compare la version, le paquet public de Firefox et la description de chaque langue à ce qui était prévu, d'après `dist/publication-<version>/` : garder ce dossier jusque-là. Code 2 : pas encore tout en ligne. Mozilla a publié la 1.3.0 en moins de cinq minutes (jusqu'à 24 h annoncées) ; l'examen de Google peut prendre des jours. N'annoncer « en ligne » qu'après cette commande.
