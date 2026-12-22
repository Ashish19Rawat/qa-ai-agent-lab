import { Router } from 'express';

export const demoRouter = Router();

demoRouter.get('/demo', (_request, response) => {
  response.status(200).json({
    status: 'demo',
    message: 'Demo response; replace with approved API behavior.'
  });
});
