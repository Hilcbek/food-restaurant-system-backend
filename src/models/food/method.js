import httpStatus from 'http-status';
import Food from './index.js';
import { ApiError } from '../../errors/apierror.js';
export const createFood = async function () {
  const newFood = await this.save();
  return {
    message: '',
    data: newFood,
    status: httpStatus.CREATED,
  };
};
export const updateFood = async function () {
  const id = this.req.params.id;
  const doesFoodExist = await Food.findById(id);
  if (!doesFoodExist) throw new ApiError('', httpStatus.NOT_FOUND);
  const fieldsToUpdate = [
    'foodName',
    'foodImage',
    'price',
    'rating',
    'isActive',
  ];
  fieldsToUpdate.forEach((field) => {
    if (this.req.body[field] !== undefined) {
      doesFoodExist[field] = this.req.body[field];
    }
  });
  await doesFoodExist.save();

  return {
    message: 'Food updated successfully!',
    data: doesFoodExist,
    status: httpStatus.OK,
  };
};
export const deleteFood = async function () {
  const id = this.req.params.id;
  const doesFoodExist = await Food.findById(id);
  if (!doesFoodExist) throw new ApiError('', httpStatus.NOT_FOUND);

  await doesFoodExist.deleteOne();
  return {
    message: 'Food deleted successfully!',
    data: doesFoodExist,
    status: httpStatus.OK,
  };
};
export const getAllFood = async function () {
  const search = this.req.query.search;
  const searchAggergation = {};

  if (search) {
    searchAggergation = {
      $match: {
        foodName: new RegExp(search, 'i'),
      },
    };
  }
  const allFoods = await Food.aggregate([searchAggergation]);
  return {
    data: allFoods,
    status: httpStatus.OK,
    message: 'All foods are fetched!',
  };
};
export const getSingleFood = async function () {
  const id = this.req.params.id;
  const doesFoodExist = await Food.findById(id);
  if (!doesFoodExist) throw new ApiError('', httpStatus.NOT_FOUND);

  return {
    data: doesFoodExist,
    status: httpStatus.OK,
    message: 'food fetched successfully!',
  };
};
