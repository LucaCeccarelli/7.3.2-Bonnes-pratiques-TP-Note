# Forest App

## Ce que j'ai fait
- Ajout des endpoints REST pour le CRUD des arbres et des forets.
- Ajout des endpoints pour lister les especes d'une foret, calculer l'absorption de CO2, et estimer la surface necessaire.
- Implementation de la logique d'absorption basee sur 25 kg CO2/an/arbre (fourchette 10-40) avec un bonus de diversite, d'apres EcoTree.
- Mise a jour de la specification OpenAPI avec les codes HTTP usuels.
- Ajout de tests unitaires pour les services domaine, controllers et adapters, ainsi que des tests d'integration (dossier `tests`) afin d'augmenter le coverage.

## Comment je l'ai fait
- Respect de l'architecture hexagonale en ajoutant des ports inbound/outbound, des services domaine et des adapters.
- Ajout d'un service de calcul CO2 et d'un controller dedie a la ressource foret.
- Extension des repositories en memoire pour supporter le CRUD complet.

### Calcul de l'absorption de CO2
- Hypothese d'absorption basee sur EcoTree (https://ecotree.green/combien-de-co2-absorbe-un-arbre?_forceLocale=fr) avec une moyenne de 25 kg CO2/an/arbre et une fourchette 10-40 kg.
- Calcul applique: somme des absorptions par arbre (prise depuis carbonStorageCapacity si fourni, sinon 25 kg/an), valeur bornee entre 10 et 40 kg/an, puis bonus de diversite de 5% par espece unique (plafonne a 30%).
- Justification: EcoTree indique une moyenne d'environ 25 kg CO2/an/arbre et une variabilite 10-40 kg/an selon essence, age et contexte, ce qui motive l'utilisation d'une moyenne bornee et d'un ajustement de diversite.

## Lancer l'application

### Prerequis
- Node.js + npm

### Installation
```bash
npm install
```

### Mode developpement
```bash
npm run dev
```
L'API est disponible sur `http://localhost:3000` et la documentation Swagger sur `http://localhost:3000/docs`.

### Build + execution
```bash
npm run build
npm start
```
