const Joi = require('joi');
const { InvariantError } = require('./errorHandler');

const schemas = {
  userRegister: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('user', 'admin').default('user')
  }),
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),
  refresh: Joi.object({
    refreshToken: Joi.string().required()
  }),
  company: Joi.object({
    name: Joi.string().required(),
    location: Joi.string().required(),
    description: Joi.string().allow('')
  }),
  category: Joi.object({
    name: Joi.string().required()
  }),
  job: Joi.object({
    company_id: Joi.string().required(),
    category_id: Joi.string().required(),
    title: Joi.string().required(),
    description: Joi.string().required(),
    job_type: Joi.string().required(),
    experience_level: Joi.string().required(),
    location_type: Joi.string().required(),
    location_city: Joi.string().allow(''),
    salary_min: Joi.number(),
    salary_max: Joi.number(),
    is_salary_visible: Joi.boolean(),
    status: Joi.string().required()
  }),
  jobUpdate: Joi.object({ // Partial update
    title: Joi.string(),
    description: Joi.string(),
    salary_max: Joi.number()
  }).min(1),
  application: Joi.object({
    user_id: Joi.string(),
    job_id: Joi.string().required(),
    status: Joi.string()
  }),
  applicationUpdate: Joi.object({
    status: Joi.string().required()
  })
};

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) throw new InvariantError(error.details[0].message);
    next();
  };
};

module.exports = { schemas, validate };