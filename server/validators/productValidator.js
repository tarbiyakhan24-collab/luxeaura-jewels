import Joi from 'joi';

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/"/g, '') }));
    return res.status(422).json({ success: false, message: 'Validation failed', errors });
  }
  req.body = value;
  next();
};

const CATEGORIES = ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Watches', 'Pendants', 'Sets'];

export const validateProduct = validate(
  Joi.object({
    name:            Joi.string().trim().min(3).max(200).required(),
    description:     Joi.string().trim().min(10).max(5000).required(),
    shortDescription:Joi.string().max(300).allow('').optional(),
    price:           Joi.number().positive().required(),
    originalPrice:   Joi.number().positive().optional(),
    category:        Joi.string().valid(...CATEGORIES).required(),
    material:        Joi.string().allow('').optional(),
    gemstone:        Joi.string().allow('').optional(),
    metal:           Joi.string().allow('').optional(),
    weight:          Joi.number().positive().optional(),
    images:          Joi.array().items(Joi.string().uri()).min(1).required(),
    stock:           Joi.number().integer().min(0).required(),
    sku:             Joi.string().allow('').optional(),
    featured:        Joi.boolean().optional(),
    newArrival:      Joi.boolean().optional(),
    bestSeller:      Joi.boolean().optional(),
    tags:            Joi.array().items(Joi.string()).optional(),
    careInstructions:Joi.string().max(1000).allow('').optional(),
  })
);

export const validateReview = validate(
  Joi.object({
    rating:  Joi.number().integer().min(1).max(5).required(),
    comment: Joi.string().trim().min(5).max(2000).required(),
  })
);
