const Subject = require("../models/Subject");
const Class = require("../models/Class");
const {
  addSubjectValidation,
  updateSubjectValidation,
} = require("../Validations/subjectValidation");

class SubjectController {

  // ✅ Add Subject
  static addSubject = async (req, res) => {
    try {
      const { error } = addSubjectValidation.validate(req.body);
      if (error)
        return res.status(400).json({ message: error.details[0].message });

      const { classId, name, code, maxMarks } = req.body;

      const classData = await Class.findById(classId);
      if (!classData)
        return res.status(404).json({ message: "Class not found" });

      const subject = await Subject.create({
        class: classId,
        name,
        code,
        maxMarks,
      });

      res.status(201).json({
        message: "Subject added successfully",
        subject,
      });

    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  // ✅ Get All Subjects
  static getAllSubjects = async (req, res) => {
    try {
      const subjects = await Subject.find().populate(
        "class",
        "course semester"
      );

      res.status(200).json(subjects);

    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  // ✅ Get Subject By ID
  static getSubjectById = async (req, res) => {
    try {
      const { id } = req.params;

      const subject = await Subject.findById(id).populate(
        "class",
        "course semester"
      );

      if (!subject)
        return res.status(404).json({ message: "Subject not found" });

      res.status(200).json({ subject });

    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  // ✅ Update Subject
  static updateSubject = async (req, res) => {
    try {
      const { id } = req.params;

      const { error } = updateSubjectValidation.validate(req.body);
       if (error)
        return res.status(400).json({ message: error.details[0].message });

      const subject = await Subject.findById(id);
      if (!subject)
        return res.status(404).json({ message: "Subject not found" });

      const { name, code, maxMarks } = req.body;

      subject.name = name || subject.name;
      subject.code = code || subject.code;
      subject.maxMarks = maxMarks || subject.maxMarks;

      await subject.save();

      res.status(200).json({
        message: "Subject updated successfully",
        subject,
      });

    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  // ✅ Delete Subject
  static deleteSubject = async (req, res) => {
    try {
      const { id } = req.params;

      const subject = await Subject.findById(id);
      if (!subject)
        return res.status(404).json({ message: "Subject not found" });

      await Subject.findByIdAndDelete(id);

      res.status(200).json({
        message: "Subject deleted successfully",
      });

    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };
}

module.exports = SubjectController;