import { Router } from 'express';
import { itemsRouter } from './items.js';

export const apiRouter = Router();

apiRouter.use('/items', itemsRouter);
