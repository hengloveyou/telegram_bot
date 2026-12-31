const express = require('express');
const router = express.Router();
const { getAllStudent, createStudent, getStudentById } = require('../CONTROLLER/studentController');
//1 Using Status Code 200 -> get() student success
// The router is mounted at /students in index.js, so its root is /students.
router.get("/", getAllStudent);
//2 Using Status Code 201 -> post() student success
router.post("/", createStudent);
//3 using method get => studentbyid
router.get("/:id", getStudentById);

module.exports = router;
