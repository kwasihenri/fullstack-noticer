const express = require("express");
const fs = require("fs");
const SUDENTS_FILE_PATH = "./backend/models/testStudents.json"

const userRouter = express.Router();

userRouter.post("/verifyStudent", async (request, response) => {
    const password = request.body.password;
    const studentId = request.body.studentId;
    if(studentId=="") return response.status(404).json({ success: false, error: "StudentId Is Required" });
    if(password=="") return response.status(404).json({ success: false, error: "Password Is Required" });
    try {
        const fileContent = await JSON.parse(fs.readFileSync(SUDENTS_FILE_PATH));
        if (fileContent.length == 0) {
            response.json({ success: false, error: "No Students Exist" });
        } else {
            const studentOfStudentId = fileContent.find((student) => student.studentId == studentId );
            // const student = fileContent.find((student) => student.password == password);
            if (studentOfStudentId) {
                const student = studentOfStudentId.password == password?studentOfStudentId:null;
                if (student) {
                    response.status(200).json({ success: true, data: student })
                } else {
                    response.status(404).json({ success: false, error: "Invalid Password" });
                }
            } else {
                response.status(404).json({ success: false, error: "Invalid StudentID" });
            }
        }
    } catch (error) {
        response.status(404).json({ success: false, error: "error reading students" });
    }
    
});

module.exports =  userRouter;












