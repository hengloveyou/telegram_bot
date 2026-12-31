const listStudent = require('../MODEL/studentModel');

//1 create function getAllStudent to get all student -> status code 200 -> get() student success
const getAllStudent = (req, res) => {
    return res.status(200).json({
        status: 200,
        message: "Get list student success",
        data: listStudent
    });
};
// 2 create createStudent function to create new student -> status code 201 -> post() student success
const createStudent = (req, res) => {
    const{studentName, gender, age, subject, payment} = req.body;
    const newStudent = {
        studentId: listStudent.length + 1,
        studentName: studentName.trim(),
        gender: gender.trim(),
        age: age,
        subject: subject.trim(),
        payment: payment
    };
    listStudent.push(newStudent);
    return res.status(201).json({
        status: 201,
        message: "Create student success",
        data: newStudent
    });
};
//create getStudentById  status 400 404 200
const getStudentById = (req, res) => {
    const id = Number(req.params.id);
    if(!Number.isInteger(id) || id < 0){
        return res.status(400).json({
            status: 400,
            message: "Invalid student ID"
        });
    }
    const findStudent = listStudent.find(student => student.studentId === id);
    if(!findStudent){
        return res.status(404).json({
            status: 404,
            message: "Student not found"
        });
    }
    return res.status(200).json({
        status: 200,
        message: "Get student by ID success",
        data: findStudent
    });
};
module.exports = { getAllStudent, createStudent, getStudentById };
