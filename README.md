# mortrp-bot (Railway Ready)

Petit bot Discord qui répond avec un lien quand quelqu'un tape `!mortrp`.

## Variables d'environnement
- `DISCORD_TOKEN` (obligatoire) : le token de ton bot Discord
- `MORTRP_LINK` (optionnelle) : le lien renvoyé par `!mortrp` (par défaut: https://tonlienici.fr)

## Lancer en local
1. Node 18+ requis
2. `npm install`
3. Crée un fichier `.env` à partir de `.env.example`
4. `npm start`

## Déployer sur Railway
1. Pousse ce dossier sur un repo GitHub (ou utilise le ZIP).
2. Sur https://railway.app → **New Project** → **Deploy from GitHub repo** (choisis ton repo).
3. Dans l'onglet **Variables** du projet Railway, ajoute :
   - `DISCORD_TOKEN` = ton token
   - `MORTRP_LINK` = le lien à envoyer (ex: https://tonlienici.fr)
4. Railway détecte `npm start` et lance le bot.
5. Regarde les **Logs** pour vérifier : tu dois voir `Connecté en tant que ...`.

### Permissions & Intents
- Dans le portail Discord Developer, active l'intent *Message Content* (si nécessaire).
- Invite le bot avec les permissions d'envoyer des messages dans les salons de tickets.

### Notes
- Pas besoin de garder ton PC allumé : Railway héberge le bot 24/7.
- Si tu veux restreindre la commande à certains salons (ex: tickets), tu peux filtrer par ID de salon dans `index.js`.
