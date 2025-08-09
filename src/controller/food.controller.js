import Food from '../models/food/index.js';

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export const createFoodController = async function (req, res) {
  const food = new Food({ ...req.body });
  food.req = req;
  const newFood = await food.createFood();
  res.json(newFood);
};

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

export const updateFoodController = async function (req, res) {
  const food = new Food({ ...req.body });
  food.req = req;
  const updatedFood = await food.updateFood();
  res.json(updatedFood);
};
/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

export const deleteFoodController = async function (req, res) {
  const food = new Food({ ...req.body });
  food.req = req;
  const deletedFoodFood = await food.deleteFood();
  res.json(deletedFoodFood);
};

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

export const getSingleFoodController = async function (req, res) {
  const food = new Food({ ...req.body });
  food.req = req;
  const getSingleFood = await food.getSingleFood();
  res.json(getSingleFood);
};

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

export const allFoodController = async function (req, res) {
  const food = new Food({ ...req.body });
  food.req = req;
  const AllFood = await food.getAllFood();
  res.json(AllFood);
};
