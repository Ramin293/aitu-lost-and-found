import path from 'node:path';
import express from 'express';
import itemsRouter from './routes/items.routes.js';
import logger from './middleware/logger.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

// Folder with index.html, style.css and app.js of the client
const clientDir = path.join(import.meta.dirname, '..', '..', 'client');

app.use(logger);

// Parse JSON bodies into req.body
app.use(express.json());

// Serve the client: GET / returns client/index.html
app.use(express.static(clientDir));

// API routes
app.use('/api/items', itemsRouter);

// Unknown routes -> 404, then the error handler (always last)
app.use(notFound);
app.use(errorHandler);

export default app;
