# WARFORGE CIVILIZATION

Studio local de création de contenu pour un jeu de stratégie et de civilisation 3D.

## Fonctionnalités implémentées

- Interface React, TypeScript, Vite et Tailwind CSS.
- Navigation responsive et tableau de bord.
- Civilisations avec drapeau, palette, époque, architecture, technologie et avantages.
- Éditeur d’assets avec modèles 3D Three.js, couleurs, échelle, filaire et statistiques.
- Bibliothèque avec recherche, filtres, favoris, collections, duplication, suppression et import JSON.
- Persistance des créations dans IndexedDB, avec repli local pour les tests.
- Générateur de textures PBR : diffuse, normale, rugosité, occlusion, hauteur et métal.
- Éditeur de terrain avec pinceaux, height map et aperçu 3D.
- Éditeur de cartes carrées ou hexagonales avec génération procédurale et vue 3D.
- Générateur procédural cohérent avec la civilisation sélectionnée.
- Exports JSON, ZIP, GLB, OBJ et cartes PNG PBR.

## Commandes

```bash
npm install
npm run dev
npm run build
npm run lint
npm test
npm audit
```

## Limites actuelles

- Import/export FBX non inclus, Three.js ne fournissant pas d’exportateur FBX natif.
- Animations et modèles 3D externes non importés ; les modèles sont générés par primitives.
- L’intégration d’une IA locale de génération reste à connecter au générateur procédural.
