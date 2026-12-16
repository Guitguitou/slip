# Est-ce qu'on doit mettre un slip ?

Troisième volet, après la MEP et l'apéro. Express + Supabase, pour tester Reactiv.

- Le verdict dépend du jour et de l'heure. Forcer : `?jour=vendredi` (`lundi` à `dimanche`, `nuit`).
- Le sondage est stocké dans Supabase (`supabase/migrations/`). Sans Supabase, le site marche et le sondage est coupé.
- Un vote par navigateur (`localStorage`), sans contrôle côté serveur.

```sh
npm install
cp .env.example .env   # facultatif en local
npm run dev
npm test
```

Sur Reactiv, la base et les variables `SUPABASE_*` sont fournies, et les migrations sont jouées au déploiement.
