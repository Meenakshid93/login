const express = require('express')
const userController = require('../controllers/userController.js')
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware.js');
const roleMiddleware = require('../middleware/roleMiddleware');
const rateLimiter = require('../middleware/rateLimitMiddleware.js');

router.post('/',userController.createUsers);
router.post('/login',rateLimiter.rateLimiter ,userController.loginUsers);
router.get('/userProfile/:id',authMiddleware, userController.getUserProfile);
router.delete('/:id',authMiddleware,roleMiddleware('admin'), userController.deleteUserData);
router.get('/studentsData',userController.getStudentData);
router.get('/student/:id', userController.getStudentById);
router.post('/studentData', userController.createStudentData);
router.post('/bulkStudentData', userController.createBulkStudentData);
router.put('/updateStudentData', userController.updateStudentData);
router.delete('/deleteStudent/:id', userController.deleteStudent);
router.get('/student/courses/:id', userController.getStudentCourses);
router.get('/allcourses', userController.allCourses);
router.get('/allStudents', userController.getAllStudentAssociatedWithCourses);
router.get('/allStudentdata/courseData', userController.getFulldataofStudentandcourses)
module.exports = router;