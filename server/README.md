# AITU Lost and Found

A web board where AITU students post lost and found items on campus, filter them and mark them as returned.

## Team

- Ramin — [@Ramin293](https://github.com/Ramin293)
- Arnur — [@arnur-kozhabergen](https://github.com/arnur-kozhabergen)

## Getting started

Requirements: Node.js 22 or newer and npm.

```bash
cd server
npm ci
npm run dev
```

The server starts on port 3000 and serves both the API and the client: open http://localhost:3000.

To use another port, set the `PORT` environment variable, for example `PORT=4000 npm run dev`.

| Script | What it does |
| --- | --- |
| `npm run dev` | starts the server with `node --watch`, restarting it on every save |
| `npm start` | starts the server without watching |

## Folder structure

```
client/                 frontend: plain HTML, CSS and JavaScript, served by Express
server/
  src/
    app.js              builds the Express app: middleware, routes, error handlers
    server.js           starts the app with app.listen on PORT
    routes/             connects URLs to controller functions
    controllers/        reads the request, calls the model, sends the response
    models/             the items array and the functions that read and change it
    middleware/         request checks, the logger, 404 and error handlers
    utils/              AppError: an error that carries an HTTP status code
```
