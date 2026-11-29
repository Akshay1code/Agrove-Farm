const Users = require('../models/users.model.js');
const AppError = require('../utils/AppError.js');

const requireRole = (...roles) => async (req, res, next) => {
  try {
    const user = await Users.findById(req.user.id).select('role');
    if (!user || !['farmer', 'admin'].includes(user.role) || !roles.includes(user.role)) return next(new AppError('Forbidden', 403));
    req.user.role = user.role;
    next();
  } catch (error) { next(error); }
};

module.exports = requireRole;
