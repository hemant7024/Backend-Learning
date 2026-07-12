import Student from "../models/college/student.models.js";

export const registerStudent = async (req, res) => {
       console.log(req.body);
   const student = await Student.create(req.body);

    res.status(201).json({
        success: true,
        data: student
    });
}