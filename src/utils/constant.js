export const MODEL_COSNTANT = {
  FOOD: 'foods',
};

export const foodValidationMessages = {
  foodName: {
    required: 'Food name is required',
    minLength: 'Food name must be at least 2 characters long',
  },
  foodImage: {
    url: 'Food image must be a valid URL',
  },
  price: {
    required: 'Price is required',
    number: 'Price must be a number',
    min: 'Price cannot be negative',
  },
  rating: {
    number: 'Rating must be a number',
    range: 'Rating must be between 1 and 5',
  },
  isActive: {
    boolean: 'isActive must be a boolean value',
  },
  id: {
    invalid: 'Invalid food ID format',
  },
};