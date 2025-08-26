const Joi = require('joi');
const jwt = require('jsonwebtoken');

const signupValidation = (req, res,next)=>{
    const schema = Joi.object({
        name: Joi.string().min(3).max(100).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(100).required(),
        role: Joi.string().valid('admin', 'user').default('user'),
        address: Joi.array().items(
            Joi.object({
              street: Joi.string().required(),
              city: Joi.string().required(),
              state: Joi.string().required(),
              country: Joi.string().required()
            })
          ),
        profileImage: Joi.string().optional(),
        isEmailVerified: Joi.boolean().optional()
    });
    const {error} = schema.validate(req.body);
    if (error) {
        return res.status(400)
        .json({message: "Bad request", error })
    }
    next();
}

const loginValidation = (req, res,next)=>{
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(100).required(),
        role: Joi.string().valid('admin', 'user').default('user')
    });
    const {error} = schema.validate(req.body);
    if (error) {
        return res.status(400)
        .json({message: "Bad request", error })
    }
    next();
}

const verifyUser = (req, res, next) => {
    const token = req.cookies.token;
  
    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token found" });
    }
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // Attach user info to request
      next();
    } catch (err) {
      return res.status(401).json({ message: "Invalid token" });
    }
}
  
module.exports ={
    signupValidation,
    loginValidation,
    verifyUser

}