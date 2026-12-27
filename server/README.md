# AITU Lost and Found

A web board where AITU students post lost and found items and mark them as returned.

Team: Ramin Smagulov ([@Ramin293](https://github.com/Ramin293)), Arnur Kozhabergen ([@arnur-kozhabergen](https://github.com/arnur-kozhabergen))

## Run

Node.js 22 or newer.

```bash
cd server
npm ci
npm run dev
```

Open http://localhost:3000. Set `PORT` to use another port.

## Endpoints

| Method | Path | Body | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/items` | - | 200 | 500 |
| GET | `/api/items/:id` | - | 200 | 400, 404, 500 |
| POST | `/api/items` | `type`, `title`, `category`, `location`, `contact` | 201 | 400, 500 |
| PATCH | `/api/items/:id` | any of the fields above or `status` | 200 | 400, 404, 500 |
| DELETE | `/api/items/:id` | - | 204 | 400, 404, 500 |

List filters: `type`, `category`, `status`, `search`. `type` is `lost` or `found`, `status` is `open` or `returned`.

## Folders

```
client/          web page
server/src/
  routes/        connect URLs to controllers
  controllers/   read the request and send the response
  models/        items array and functions that use it
  middleware/    logger, validation, 404 and error handlers
  utils/         AppError with an HTTP status code
```

## Example

```bash
curl http://localhost:3000/api/items/2
```

```json
{
  "id": 2,
  "title": "Keys with a red keychain",
  "category": "keys",
  "location": "Canteen, near the entrance",
  "contact": "+7 700 000 00 02",
  "type": "found",
  "status": "open",
  "createdAt": "2026-12-21T12:40:00.000Z"
}
```
