# Démo web du traducteur — déploiement Railway

Sert `public/index.html` (le prototype écran-partagé) via HTTPS, pour que
Chrome/Safari autorisent l'accès au micro (ça ne marche pas en `file://`).

## Déployer

1. Nouveau service Railway (dans le même projet que `traducteur-relay` ou un nouveau projet,
   peu importe) — "Deploy from GitHub repo" avec ce dossier poussé sur GitHub, ou upload direct.
2. Aucune variable d'environnement nécessaire ici (le prototype appelle directement le relais
   déjà déployé, `https://traducteur-production.up.railway.app`).
3. Une fois déployé : Settings → Networking → **Generate Domain** (gratuit) pour obtenir
   une URL `https://xxxx.up.railway.app`.
4. Ouvre cette URL dans Chrome (Mac ou Android) — le micro devrait maintenant fonctionner.

## Important

Cette démo web reste un prototype : sur iPhone, ni Safari ni Chrome iOS ne supportent
`SpeechRecognition` (contrainte WebKit imposée par Apple). Pour tester sur iPhone, il faut
le vrai build natif React Native (`traducteur-rn`, via EAS).
