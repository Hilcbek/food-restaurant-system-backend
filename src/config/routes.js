import express from 'express';
import foodRouter from '../routers/food.router.js';

const router = express.Router();
router.use('/food', foodRouter);

export default router