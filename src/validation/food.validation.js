import { body, check, param } from 'express-validator';
import { foodValidationMessages } from '../utils/constant.js';

export const createFoodValdiation = () => [
  body('foodName')
    .notEmpty()
    .withMessage(foodValidationMessages.foodName.required)
    .isLength({ min: 2 })
    .withMessage(foodValidationMessages.foodName.minLength),

  body('foodImage')
    .optional({ checkFalsy: true })
    .isURL()
    .withMessage(foodValidationMessages.foodImage.url),

  body('price')
    .notEmpty()
    .withMessage(foodValidationMessages.price.required)
    .isNumeric()
    .withMessage(foodValidationMessages.price.number)
    .custom((value) => value >= 0)
    .withMessage(foodValidationMessages.price.min),

  body('rating')
    .optional()
    .isNumeric()
    .withMessage(foodValidationMessages.rating.number)
    .custom((value) => value >= 1 && value <= 5)
    .withMessage(foodValidationMessages.rating.range),

  body('isActive')
    .optional()
    .isBoolean()
    .withMessage(foodValidationMessages.isActive.boolean),
];

export const updateFoodValidation = () => [
  param('id')
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage(foodValidationMessages.id.invalid),

  body('foodName')
    .optional()
    .isLength({ min: 2 })
    .withMessage(foodValidationMessages.foodName.minLength),

  body('foodImage')
    .optional({ checkFalsy: true })
    .isURL()
    .withMessage(foodValidationMessages.foodImage.url),

  body('price')
    .optional()
    .isNumeric()
    .withMessage(foodValidationMessages.price.number)
    .custom((value) => value >= 0)
    .withMessage(foodValidationMessages.price.min),

  body('rating')
    .optional()
    .isNumeric()
    .withMessage(foodValidationMessages.rating.number)
    .custom((value) => value >= 1 && value <= 5)
    .withMessage(foodValidationMessages.rating.range),

  body('isActive')
    .optional()
    .isBoolean()
    .withMessage(foodValidationMessages.isActive.boolean),
];

export const deleteFoodValdiation = () => [
  param('id')
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage(foodValidationMessages.id.invalid),
];

export const singleFoodValdiation = () => [
  param('id')
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage(foodValidationMessages.id.invalid),
];
