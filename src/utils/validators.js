const Joi = require('joi');

const calculationSchema = Joi.object({
  category: Joi.string().valid('placards', 'sanitaire', 'cuisine').required(),
  dimensions: Joi.object({
    length: Joi.number().positive().required(),
    width: Joi.number().positive(),
    height: Joi.number().positive(),
    quantity: Joi.number().integer().min(1).default(1)
  }).required(),
  materialType: Joi.string().required(),
  quality: Joi.string(),
  openings: Joi.array().items(
    Joi.object({
      type: Joi.string(),
      length: Joi.number().positive(),
      width: Joi.number().positive(),
      count: Joi.number().integer().min(1).default(1)
    })
  ).optional()  // هاد السطر مهم
});

function validateCalculationRequest(data) {
  const { error } = calculationSchema.validate(data);
  if (error) {
    return error.details[0].message;
  }
  return null;
}

module.exports = { validateCalculationRequest };