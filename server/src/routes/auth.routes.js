const router = require('express').Router();
const { authLimiter } = require('../middlewares/rateLimit.middleware.js');
const auth = require('../controllers/auth.controller.js');
import { validate } from "../validators/validate.js";
import {
  registerValidator,
  loginValidator
} from "../validators/auth.validator.js";

router.post('/register', authLimiter,validate(registerValidator), auth.register);
router.post('/login', authLimiter,validate(loginValidator), auth.login);

module.exports = router;