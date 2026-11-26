# Site du CDEJ TG0905 « Amenouveve »

Site vitrine du Centre de Développement de l'Enfant et du Jeune TG0905, partenaire de Compassion Togo.
Construit avec React et Vite.

## Modifier le contenu

Tous les textes, liens et coordonnées se trouvent dans [`src/data.js`](src/data.js).
Les images sont dans [`public/images/`](public/images/).

## Lancer en local (Node.js 20 ou plus)

```bash
npm install
npm run dev        # site sur http://localhost:5174
npm run build      # version de production dans dist/
```

## Lancer avec Docker

```bash
docker compose up -d --build
```

Le site est alors disponible sur http://localhost:8080.
Pour utiliser un autre port : `PORT=80 docker compose up -d --build`.

Sans Docker Compose :

```bash
docker build -t cdej-tg0905 .
docker run -d -p 8080:80 --name cdej-tg0905 cdej-tg0905
```

L'image compile le site avec Node.js, puis le sert avec nginx (image finale légère, sans Node.js).
