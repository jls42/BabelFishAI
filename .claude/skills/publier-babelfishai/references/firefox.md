# Envoyer une version sur Firefox Add-ons (AMO)

Parcours suivi avec Claude in Chrome pour la 1.3.0, le 23/12/2026. Après chaque clic, faire une capture : la page peut avoir changé.

Fiche : `https://addons.mozilla.org/fr/developers/addon/babelfishai-by-jls42-org/edit`

## 1. Entrer

Ouvrir la fiche. Si Mozilla demande une connexion, le propriétaire la fait. Suivre « Envoyer une nouvelle version ».

Une page « Accord de distribution » peut s'afficher à la place du formulaire. C'est normal quand Mozilla a changé son accord depuis la dernière acceptation (celui du 1er décembre 2026 pour la 1.3.0). C'est un engagement au nom du propriétaire : expliquer en une phrase pourquoi la page apparaît, puis lui demander de cocher et d'accepter, ou son accord explicite pour le faire.

## 2. Déposer le paquet

Trouver le champ fichier (masqué) avec `find`, puis `file_upload`. Donner l'archive de `dist/publication-<version>/`. L'outil n'accepte que les fichiers que la session a le droit de lire : si Claude a été lancé hors du dépôt, l'archive est refusée, demander alors d'ajouter le dossier avec `/add-dir`.

La validation prend quelques secondes. Attendu : 0 erreur et l'avertissement `KEY_FIREFOX_ANDROID_UNSUPPORTED_BY_MIN_VERSION`, sans objet car l'extension ne vise pas Android. Tout autre message se lit avant de continuer ; `npx addons-linter@latest <archive>` donne le détail. Laisser « Firefox pour Android » décoché, puis « Continuer ».

## 3. Notes aux testeurs

La seule zone de texte visible reçoit `notes-testeurs.txt`, même si son étiquette dit « Notes de version » : le site masque le vrai champ des notes de version sur cette page. L'étiquette `vX.Y.Z` citée dans ce texte doit exister sur GitHub avant l'envoi.

« Soumettre la version ». À la question sur le code source, répondre « Non » : ni minification ni assemblage, et la seule bibliothèque minifiée est celle de Mozilla, déclarée dans les notes. Si cela change un jour, la réponse change aussi. « Continuer » mène à « Version soumise ».

## 4. Notes de version

« Modifier la version X.Y.Z » : remplir « Notes de version » en français, enregistrer. Puis menu « Traduire en », « English (US) », remplir, enregistrer. Le menu ne réagit qu'à de vrais clics aux coordonnées, pas à un clic par référence. Vérifier que l'étiquette sous « Notes de version » a changé de langue avant d'écrire, sinon l'anglais remplace le français.

## 5. Description

Seulement si `preparer` annonce des descriptions à coller. Sur la fiche, « Modifier » à côté de « Décrivez votre module », remplacer « Description » par `descriptions/en.txt`, enregistrer. Le texte est en anglais dans le champ « Français » : c'est l'état voulu jusqu'ici, ne pas le changer sans demander.

## 6. Finir

Lancer `stores.py verifier`, puis fermer l'onglet ouvert pour l'envoi.
