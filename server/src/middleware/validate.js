const validate = (schema) => async (req, _res, next) => {
  try {
    const parsed = await schema.parseAsync(req.body);
    req.validatedBody = parsed;
    next();
  } catch (error) {
    if (error.errors) {
      next({ status: 422, message: 'Validation failed', details: error.errors });
      return;
    }
    next(error);
  }
};

export default validate;
