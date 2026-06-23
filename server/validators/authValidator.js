import Joi from 'joi';

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (!error) return next();

  const errors = error.details.map((d) => ({
    field:   d.path.join('.'),
    message: d.message.replace(/"/g, ''),
  }));
  return res.status(422).json({ success: false, message: 'Validation failed', errors });
};

export const validateRegister = validate(
  Joi.object({
    name:        Joi.string().trim().min(2).max(80).required(),
    email:       Joi.string().email().lowercase().max(120).required(),
    password:    Joi.string().min(6).max(128)
      .pattern(/[A-Z]/, 'uppercase')
      .pattern(/[0-9]/, 'number')
      .required()
      .messages({
        'string.pattern.name': 'Password must contain at least one {{#name}} letter',
      }),
    phone:       Joi.string().allow('').optional(),
    gdprConsent: Joi.boolean().optional(),
  })
);

export const validateLogin = validate(
  Joi.object({
    email:    Joi.string().email().required(),
    password: Joi.string().required(),
  })
);

export const validateResetPassword = validate(
  Joi.object({
    password: Joi.string().min(6).max(128).required(),
  })
);
