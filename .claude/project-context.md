# Contexte projet — Tree of Life Consulting

Site Astro (pages générées à partir de fichiers de contenu), hébergé sur
Netlify. Le propriétaire modifie les textes lui-même dans `/admin`
(Sveltia CMS). Voir `README.md` pour la carte des fichiers.

## Règles importantes

- Le **contenu** est dans `src/content/` (JSON + Markdown). Le **code** des
  pages est dans `src/pages/`. Si on ajoute un champ dans un JSON, l'ajouter
  aussi dans `public/admin/config.yml`, sinon il n'est pas modifiable.
- Formulaires Netlify `contact` et `quote` : **ne jamais retirer**
  `data-netlify="true"`, ni les champs cachés `form-name` / `bot-field`.
- Réservation : Cal.com, lien par type d'appel dans `src/content/pages/book.json`.
- Les anciennes adresses (`*.html`, WordPress) sont redirigées dans `netlify.toml`.

## Publication

Pousser vers `main` met le site en ligne automatiquement (Netlify construit
puis déploie). Les enregistrements faits dans `/admin` sont aussi des
commits sur la branche indiquée dans `public/admin/config.yml`.
