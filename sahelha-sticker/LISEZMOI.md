# Sahelha Sticker — mises à jour

L'application lit `version.json` (au plus toutes les 6 heures, ou « Licence › Mises à jour »).
Si `versionCode` est plus grand que la version installée, elle propose la mise à jour, télécharge l'APK,
vérifie son empreinte `sha256` et son certificat de signature, puis ouvre l'installateur d'Android (par-dessus l'ancienne version).

Pour publier une nouvelle version : ajoutez le nouvel APK dans ce dossier, puis mettez à jour `version.json`
(versionCode, versionName, apk, sha256, taille, notes). `"obligatoire": true` bloque l'application tant qu'elle n'est pas mise à jour.
Ce dossier est séparé des mises à jour de SAHILEHA PRO (tags maj-…) et de SAHILEHA DISTR : il ne les touche pas.
