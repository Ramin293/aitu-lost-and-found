import express from 'express';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

// Parse JSON bodies into req.body
app.use(express.json());

// Unknown routes -> 404, then the error handler (always last)
app.use(notFound);
app.use(errorHandler);

export default app;
