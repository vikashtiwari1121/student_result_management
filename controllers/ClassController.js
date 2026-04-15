const Class = require('../models/Class');
const { addClassValidation, updateClassValidation } = require('../Validations/classValidation');

class ClassController {

    static async addClass(req, res) {
        try {
            //joi validation
            const { error } = addClassValidation.validate(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }
            const { course, semester } = req.body;

            //check if class already exists
            const exist = await Class.findOne({ course, semester });
            if (exist) {
                return res.status(400).json({ message: "Class already exists" });
            }
            const newClass = await Class.create({ course, semester });
            return res.status(201).json({
                message: "Class added successfully",
                class: newClass
            });
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    static async getAllClasses(req, res) {
        try {
            const classes = await Class.find().sort({ course: 1, semester: 1 });
            return res.status(200).json(classes);
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    static async getClassById(req, res) {
        try {

            const classData = await Class.findById(req.params.id);
            if (!classData) {
                return res.status(404).json({ message: "Class not found" });
            }
            return res.status(200).json(classData);
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    static async updateClass(req, res) {
        try {
            //joi validation
            const { error } = updateClassValidation.validate(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }
            const { course, semester } = req.body;
            const classData = await Class.findById(req.params.id);
            if (!classData) {
                return res.status(404).json({ message: "Class not found" });
            }

            if (course) classData.course = course;
            if (semester) classData.semester = semester;

            await classData.save();
            res.status(200).json({ message: "Class updated successfully", class: classData });

        }

        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "server error" });
        }
    }

    static async deleteClass(req, res) {
        try {
            const classData = await Class.findById(req.params.id);
            if (!classData) {
                return res.status(404).json({ message: "Class not found" });
            }

            await Class.findByIdAndDelete(req.params.id);

            res.status(200).json({ message: "Class deleted successfully" });
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "server error" });
        }
    }
}


module.exports = ClassController;