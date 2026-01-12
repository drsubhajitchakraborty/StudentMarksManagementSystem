const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const admin = require('../controllers/admin.controller');
import { validate } from "../validators/validate.js";
import {
  uploadMarksValidator,
  updateMarksValidator
} from "../validators/marks.validator.js";
router.use(auth, role('admin'));

router.post('/approve-student/:id', admin.approveStudent);
router.get('/pending-students', admin.pendingStudents);
router.get('/all-students', admin.allStudents);
router.post('/upload-marks', validate(uploadMarksValidator), admin.uploadMarks);
router.put('/update-marks/:id', validate(updateMarksValidator), admin.updateMarks);
router.delete('/delete-marks/:id', admin.deleteMarks);
router.get('/marks-report', admin.marksReport);

module.exports = router;