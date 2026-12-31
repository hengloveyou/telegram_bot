const express = require('express');
const app = express();
const PORT = 4000;
app.use(express.json());
// const listStudent=[
//     {studentId:1, studentName:"John", gender:"Male", age:20},
//     {studentId:2, studentName:"Jane", gender:"Female", age:22},
//     {studentId:3, studentName:"Bob", gender:"Male", age:21}
// ];
const studentRoute = require('./ROUTES/studentRoute');
app.use('/students', studentRoute);


// access root project
app.get("/",(req,res)=>{
    res.send("NodeJS is starting....");
});
// Startup server NodeJs
app.listen(PORT, ()=>{
    console.log(`Server is running with: http://localhost:${PORT}`);
})
