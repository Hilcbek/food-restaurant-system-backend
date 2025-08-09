import { validationResult } from 'express-validator';
import httpStatus from 'http-status';
/**
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 * @returns
 */
export const parseValidation = (req, res, next) => {
  try {
    const validateResult = validationResult(req);
    if (!validateResult.isEmpty()) {
      const errors = validateResult.array().map((err) => err.msg);
      return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        error: errors,
      });
    }
    next();
  } catch (error) {
    next(error);
  }
};
