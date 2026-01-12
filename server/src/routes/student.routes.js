const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const student = require('../controllers/student.controller');

router.use(auth, role('student'));

router.get('/profile', student.profile);
router.get('/marks', student.marks);
router.get('/result', student.result);
router.get('/subjects', student.subjects);

module.exports = router;
