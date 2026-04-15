const Student = require('../models/Student');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const { addStudentValidation, updateStudentValidation } = require('../Validations/studentValidation');

class StudentController {

    static async addstudent(req, res) {
        try {
            //joi validation
            const { error } = addStudentValidation.validate(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }

            // console.log(req.body);
            // res.send("student added successfully");
            const { name, rollNo, course, semester, year, password, email } = req.body;

            //check if rollno already exists
            const exist = await Student.findOne({ rollNo });
            if (exist) {
                return res.status(400).json({ message: "Roll number already exists" });
            }

            //Hash password
            const hashed = await bcrypt.hash(password, 10);

            //generate temporary email if not provided
            const studentEmail = email || `${rollNo}@college.com`;
            if (await User.findOne({ email: studentEmail }))
                return res.status(400).json({ message: "Email already exists" });


            const user = await User.create({
                name,
                email: studentEmail,
                password: hashed,
                role: 'student'
            });


            //create student
            const student = await Student.create({
                user: user._id,
                rollNo,
                course,
                semester,
                year
            });

            return res.status(201).json({
                message: "Student added successfully",
                student
            });


        }
        catch (error) {
            console.log(error);

            //Handle duplicate email error

            res.status(500).json({ message: "server error" });
        }


    }


    static getAllStudents = async (req, res) => {
        try {
            const students = await Student.find().populate(
                "user",
                "name role email"
            );

            res.status(200).json(students);
        } catch (error) {
            res.status(500).json({ message: "server error" });
        }
    };

    static getStudentById = async (req, res) => {
        try {
            const { id } = req.params;
            //console.log(id);

            const student = await Student.findById(id).populate('user', 'name role email');
            console.log(student);

            if (!student) {
                return res.status(404).json({ message: "Student not found" });
            }
            res.status(200).json(student);


        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "server error" });
        }
    }

    static updateStudent = async (req, res) => {
        try {

            const { error } = updateStudentValidation.validate(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }

            const { id } = req.params;
            const { name, email, password, course, semester, year } = req.body;

            const student = await Student.findById(id);
            if (!student) {
                return res.status(404).json({ message: "Student not found" });
            }

            const user = await User.findById(student.user);
            if (!user) {
                res.status(200).json("user not found");
            }

            if (name) user.name = name;
            if (email && email !== user.email) {
                const existEmail = await User.findOne({ email });
                if (existEmail) {
                    return res.status(400).json({ message: "Email already exists" });
                }
                user.email = email;
            }
            if (password) {
                user.password = await bcrypt.hash(password, 10);

            }
            await user.save();

            if (course) student.course = course;
            if (semester) student.semester = semester;
            if (year) student.year = year;

            await student.save();

            res.status(200).json({ message: "Student updated successfully" }, student);


        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "server error" });
        }

    }

    static deleteStudent = async (req, res) => {
        try {
            const { id } = req.params;
            const student = await Student.findById(id);
            if (!student) {
                return res.status(404).json({ message: "Student not found" });
            }

            //delete user associated with student
            await User.findByIdAndDelete(student.user);


            //delete student
            await Student.findByIdAndDelete(id);

            res.status(200).json({ message: "Student deleted successfully" });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "server error" });
        }
    }
}
module.exports = StudentController;