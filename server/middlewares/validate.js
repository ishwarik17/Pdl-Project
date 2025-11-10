export function validate(schema) {
  return async (req, res, next) => {
    try {
      await schema.validateAsync(req.body, { abortEarly: false, stripUnknown: true });
      next();
    } catch (err) {
      res.status(400).json({ error: 'Validation failed', details: err.details });
    }
  };
}
