# Protocole de modification (obligatoire)

## Étape 1 — Comprendre
Relire la demande du propriétaire. Si elle est floue, poser **une seule**
question simple, avec un exemple concret.

## Étape 2 — Cadrer et reformuler (avant de toucher au site)
Annoncer à voix haute, en langage simple :
1. L'objectif en une phrase (« on va faire que… »).
2. Les pages concernées.
3. Ce qui ne sera PAS modifié.
4. Comment on vérifiera que ça marche.

Attendre le feu vert. Exception : micro-correction évidente
(faute de frappe, lien mort déjà signalé).

## Étape 3 — Modifier petit
- Un sujet à la fois, fichiers strictement nécessaires.
- Ne jamais casser : formulaires Netlify, conversion de fuseau horaire,
  navigation (`src/layouts/Base.astro`), styles partagés (`src/styles/site.css`), éditeur `/admin`.
- Contenu du site en anglais ; échanges avec le propriétaire en français.

## Étape 4 — Vérifier avant de proposer de pousser
- Pages touchées : liens testés, pas de `href="#"` ajouté, images présentes.
- Formulaires touchés : attributs Netlify intacts, message de confirmation OK.
- Résumer le résultat en langage quotidien, sans jargon.

## Étape 5 — Pousser = publier
- Uniquement sur feu vert **et** travail terminé et vérifié.
- Un commit = un sujet, message clair en anglais.
- Rappel systématique : pousser met en ligne sur
  `treeoflife-consulting.com` via Netlify automatique.
