import express from 'express';
import * as foodController from '../controller/food.controller.js';
const foodRouter = express();
import * as foodValdiation from '../validation/food.validation.js';
import { parseValidation } from '../config/validation.js';
import { catchAsync } from '../config/catchAsync.js';
foodRouter.post(
  '/',
  foodValdiation.createFoodValdiation(),
  parseValidation,
  catchAsync(foodController.createFoodController)
);
foodRouter.put(
  '/:id',
  foodValdiation.updateFoodValidation(),
  parseValidation,
  catchAsync(foodController.updateFoodController)
);
foodRouter.delete(
  '/:id',
  foodValdiation.deleteFoodValdiation(),
  parseValidation,
  catchAsync(foodController.deleteFoodController)
);

foodRouter.get(
  '/:id',
  foodValdiation.singleFoodValdiation,
  parseValidation,
  catchAsync(foodController.getSingleFoodController)
);
foodRouter.get('/', catchAsync(foodController.allFoodController));

export default foodRouter