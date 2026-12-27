import express from 'express';
import itemsRouter from './routes/items.routes.js';
import logger from './middleware/logger.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

// Parse JSON bodies into req.body
app.use(express.json());
app.use(logger);

// API routes
app.use('/api/items', itemsRouter);

// Unknown routes -> 404, then the error handler (always last)
app.use(notFound);
app.use(errorHandler);

export default app;
