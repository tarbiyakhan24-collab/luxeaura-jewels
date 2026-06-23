import Joi from 'joi';

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/"/g, '') }));
    return res.status(422).json({ success: false, message: 'Validation failed', errors });
  }
  next();
};

export const validateOrder = validate(
  Joi.object({
    items: Joi.array().items(
      Joi.object({
        product:  Joi.string().required(),
        name:     Joi.string().required(),
        image:    Joi.string().required(),
        price:    Joi.number().positive().required(),
        quantity: Joi.number().integer().min(1).required(),
      })
    ).min(1).required(),
    shippingAddress: Joi.object({
      fullName: Joi.string().required(),
      phone:    Joi.string().required(),
      street:   Joi.string().required(),
      city:     Joi.string().required(),
      state:    Joi.string().required(),
      country:  Joi.string().required(),
      zipCode:  Joi.string().required(),
    }).required(),
    paymentMethod: Joi.string().valid('Credit Card','Debit Card','UPI','Net Banking','COD').required(),
    itemsPrice:    Joi.number().required(),
    shippingPrice: Joi.number().required(),
    taxPrice:      Joi.number().required(),
    totalPrice:    Joi.number().required(),
  })
);
