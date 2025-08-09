import { model } from 'mongoose';
import * as foodMethod from './method.js';
import foodSchema from './schema.js';
import * as foodStatics from './statics.js';
import * as constatnts from '../../utils/constant.js';
foodSchema.method(foodMethod);
foodSchema.static(foodStatics);

const Food = model(constatnts.MODEL_COSNTANT.FOOD, foodSchema);
export default Food;
