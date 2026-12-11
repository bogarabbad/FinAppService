# finapp-service

REST API en Express para guardar y servir los datos de FinApp (aplicación móvil Android).

## Requisitos

- Node.js 20 o superior

## Arranque

```bash
npm install
cp .env.example .env
npm run dev
```

En Windows, copia `.env.example` a `.env` si quieres sobreescribir el puerto u orígenes CORS. Sin ese archivo el servidor usa los valores por defecto (`PORT=3000`).

- `npm run dev` — recarga al guardar (nodemon)
- `npm start` — ejecución sin recarga

## Endpoints

| Método | Ruta       | Descripción        |
| ------ | ---------- | ------------------ |
| GET    | `/health`  | Estado del proceso |
| GET    | `/api/v1`  | Identidad de la API |

Las rutas de negocio irán bajo `/api/v1`.
