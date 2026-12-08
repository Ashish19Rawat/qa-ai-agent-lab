import express from 'express';
import { demoRouter } from './routes/demo';

export const app = express();

app.use('/api/v1', demoRouter);
