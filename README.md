# Pierres

Petite application web installable pour reconnaître des pierres, avec ou sans réseau.

- Sans réseau : filmer une pierre, consulter 169 fiches, chercher un nom par description, tenir un carnet.
- Au retour du réseau, application ouverte : les pierres en attente sont analysées par Claude avec la clé de la personne, puis elle valide ou corrige.
- Carnet, photos et clé restent dans le téléphone. Ce dépôt ne contient que le code et les fiches.
- Les photos de comparaison viennent de Wikimedia Commons, avec auteur et licence affichés.

Pour publier une modification : changer aussi le numéro `V` dans `sw.js`.

`anthropic.js` est le SDK officiel `@anthropic-ai/sdk` 1.25.0 regroupé avec esbuild (licence MIT). Polices Gloock et Figtree : licence SIL OFL.

Installation : ouvrir l'adresse GitHub Pages dans Safari, puis Partager, « Sur l'écran d'accueil ».

Carte : Leaflet 1.9.4 (licence BSD 2), fond Plan IGN (Géoplateforme), contours des départements IGN et INSEE (Licence ouverte).
