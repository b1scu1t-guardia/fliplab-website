# Flip.lab

Site vitrine du Flipper Zero : modèle 3D interactif, pages Fonctions / Fiche technique / Contact, thème clair/sombre, assistant IA.

## Organisation

```
flip-lab/
├── index.html            Page unique (accueil + 3 pages, navigation par #/page)
├── css/
│   └── style.css         Tous les styles (thèmes, hero 3D, chat)
├── js/
│   ├── three.min.js      three.js r128 (global THREE)
│   ├── GLTFLoader.js     Chargeur GLB compatible r128
│   ├── viewer.js         Scène 3D, écran du Flipper, D-pad, easter egg dino
│   ├── main.js           Défilement du hero, compteurs, menu, routage
│   ├── theme.js          Bascule clair/sombre (localStorage « fl-theme »)
│   ├── chat.js           Assistant (appelle POST api/chat)
│   └── model-data.js     Modèle en base64 : secours quand fetch est impossible (file://)
└── assets/
    └── flipper_zero.glb  Modèle 3D
```

## À savoir
- Ouvrir via un serveur HTTP (ex. `python3 -m http.server`) : en `file://` le modèle passe par model-data.js (ça marche, mais plus lourd).
- Le chat a besoin d'un endpoint `api/chat` côté serveur (clé Groq). Sans lui, le site affiche un message d'erreur poli.
- Les versions `?v=4` des fichiers servent à vider le cache : à incrémenter à chaque modification.
- À personnaliser avant publication : e-mail dans la page Contact, vérification des specs.
