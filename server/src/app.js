import express from 'express';

const app = express();

// Parse JSON bodies into req.body
app.use(express.json());

export default app;
