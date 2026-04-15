const express = require('express')
const AuthController = require('../controllers/AuthController')
const route= express.Router()
const authMiddleware= require('../Middleware/authMiddleware')
const StudentController = require('../controllers/StudentController')
const ClassController = require('../controllers/ClassController')
const SubjectController = require('../controllers/SubjectController')
const ResultController = require('../controllers/ResultController')

route.post('/register',AuthController.register)
route.post('/login',AuthController.login)
route.post('/logout',AuthController.logout)
route.post('/change-password',authMiddleware,AuthController.changePassword)
route.get('/profile',authMiddleware,AuthController.profile)

route.post('/addstudent',authMiddleware,StudentController.addstudent)
route.get('/getAllStudents',authMiddleware,StudentController.getAllStudents)
route.get('/viewStudent/:id',authMiddleware,StudentController.getStudentById)
route.put('/updateStudent/:id',authMiddleware,StudentController.updateStudent)
route.delete('/deleteStudent/:id',authMiddleware,StudentController.deleteStudent)

route.post('/addClass',authMiddleware,ClassController.addClass)
route.get('/getAllClasses',authMiddleware,ClassController.getAllClasses)
route.get('/viewClass/:id',authMiddleware,ClassController.getClassById)
route.put('/updateClass/:id',authMiddleware,ClassController.updateClass)
route.delete('/deleteClass/:id',authMiddleware,ClassController.deleteClass)

route.post('/addSubject',authMiddleware,SubjectController.addSubject)
route.get('/getAllSubjects',authMiddleware,SubjectController.getAllSubjects)
route.get('/viewSubject/:id',authMiddleware,SubjectController.getSubjectById)
route.put('/updateSubject/:id',authMiddleware,SubjectController.updateSubject)
route.delete('/deleteSubject/:id',authMiddleware,SubjectController.deleteSubject)

//result add
route.post("/admin/result/bulk",authMiddleware,ResultController.addBulkResult);
route.get("/admin/all/result",authMiddleware,ResultController.allResult);
route.get("/my-result", authMiddleware, ResultController.getMyResult);




module.exports=route