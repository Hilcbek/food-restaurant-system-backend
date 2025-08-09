import express from 'express';
import * as foodController from '../controller/food.controller.js';
const foodRouter = express();
foodRouter.post('/', foodController.createFoodController);
