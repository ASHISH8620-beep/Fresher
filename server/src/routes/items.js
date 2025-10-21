import { Router } from 'express';
import { z } from 'zod';
import { Item } from '../models/Item.js';
import { withTransaction } from '../utils/transactions.js';

export const itemsRouter = Router();

const ItemSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000).optional().default(''),
  priceCents: z.number().int().nonnegative(),
  sku: z.string().min(1).max(100),
});

itemsRouter.get('/', async (_req, res, next) => {
  try {
    const items = await Item.find().lean();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

itemsRouter.post('/', async (req, res, next) => {
  try {
    const parsed = ItemSchema.parse(req.body);

    const created = await withTransaction(async (session) => {
      const docs = await Item.create([parsed], { session });
      return docs[0];
    });

    res.status(201).json({ item: created });
  } catch (err) {
    next(err);
  }
});

itemsRouter.get('/:id', async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ error: { message: 'Item not found' } });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

itemsRouter.put('/:id', async (req, res, next) => {
  try {
    const parsed = ItemSchema.parse(req.body);

    const updated = await withTransaction(async (session) => {
      return await Item.findByIdAndUpdate(
        req.params.id,
        { $set: parsed },
        { new: true, runValidators: true, session }
      );
    });

    if (!updated) return res.status(404).json({ error: { message: 'Item not found' } });
    res.json({ item: updated });
  } catch (err) {
    next(err);
  }
});

itemsRouter.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await withTransaction(async (session) => {
      return await Item.findByIdAndDelete(req.params.id, { session });
    });

    if (!deleted) return res.status(404).json({ error: { message: 'Item not found' } });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});
