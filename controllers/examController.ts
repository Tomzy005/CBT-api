import { Request, Response } from "express";
import { Exam } from "../models/exam";
import { Question } from "../models/question"; 
import {Submission}from "../models/submission";
import { User } from "../models/user";


// ✅ Staff creates an exam with questions
export const createExam = async (req: any, res: Response) => {
  try {
    const { subject, department, title, startTime, endTime, questions } = req.body; // questions = [{questionText, options, correctAnswer}]
    const createdBy = req.user.id;

    const start = startTime ? new Date(startTime) : null;
    const end = endTime ? new Date(endTime) : null;

    const createdQuestions = await Question.insertMany(questions);
    const questionIds = createdQuestions.map(q => q._id);

    const exam = await Exam.create({ subject, department, title, questions: questionIds, createdBy, startTime: start, endTime: end,});

    const toWAT = (date: Date | null) => {
      if (!date) return null;
      const watDate = new Date(date);
      watDate.setHours(watDate.getHours() + 1); // UTC+1
      return watDate.toISOString().replace("T", " ").slice(0, 19); // YYYY-MM-DD HH:MM:SS
    };
    
    res.status(201).json({
      message: "Exam created successfully",
      exam: {
        _id: exam._id,
        department: exam.department,
        subject: exam.subject,
        title: exam.title,
        totalQuestions: exam.questions.length,
        startTime: toWAT(exam.startTime),
        endTime: toWAT(exam.endTime),
      },
    });

  } catch (error) {
    res.status(500).json({ message: "Error creating exam", error });
  }
};

// ✅ Staff: Get all their created exams & Students: Get all exams available
export const getMyExams = async (req: any, res: Response) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role; // assuming role exists

    const matricNumber = req.user.matricNumber;

    const student = await User.findOne({matricNumber})
    if (!student){
        return res.status(404).json({message: "Student not found"})
    }

    let exams;

    if (userRole === "0") {
      // Staff: only their own exams
      exams = await Exam.find({ createdBy: userId }).lean();
    } else if (userRole === "1") {
      // Student: all available exams
      exams = await Exam.find({
        department: student.department,
        subject: {$in: student.subjects}
      }).lean();
    } else {
      return res.status(403).json({ message: "Invalid user role" });
    }

    if (!exams.length) {
      return res.status(404).json({
        count: 0,
        exams: [],
        message: userRole === "0"
          ? "You haven't created any exams yet."
          : "No exams are currently available."
      });
    }

    // Helper to convert UTC to WAT
    const toWAT = (date: Date | null) => {
      if (!date) return null;
      const watDate = new Date(date);
      watDate.setHours(watDate.getHours() + 1); // UTC+1
      return watDate.toISOString().replace("T", " ").slice(0, 19);
    };

    res.json({
      count: exams.length,
      exams: exams.map((exam) => ({
        _id: exam._id,
        subject: exam.subject,
        title: exam.title,
        totalQuestions: exam.questions.length,
        startTime: toWAT(exam.startTime),
        endTime: toWAT(exam.endTime),
        // Excluding all question details
      }))
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching exams", error });
  }
};


function shuffleArray(array: any[]) {
  // Fisher-Yates shuffle
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ✅ Students get randomized questions (without correct answers)
export const getExamQuestions = async (req: Request, res: Response) => {
  try {
    const userRole = (req as any).user.role; // assuming you have user role in req.user

    const exam = await Exam.findById(req.params.examId)
      .populate("questions")
      .lean();

    if (!exam) return res.status(404).json({ message: "Exam not found" });

    const now = new Date();
    const startTimeUTC = new Date(exam.startTime);
    const endTimeUTC = new Date(exam.endTime);

    // Convert UTC to WAT for display
    const startTimeWAT = startTimeUTC.toLocaleString("en-NG", {
      timeZone: "Africa/Lagos",
      hour12: true,
    });
    const endTimeWAT = endTimeUTC.toLocaleString("en-NG", {
      timeZone: "Africa/Lagos",
      hour12: true,
    });

    // Prevent students from accessing exams outside of time window
    if (userRole === "1") {
      if (exam.startTime && now < startTimeUTC)
        return res.status(403).json({ message: "Exam not yet available" });
      if (exam.endTime && now > endTimeUTC)
        return res.status(403).json({ message: "Exam has expired" });
    }

    // Shuffle the questions
    const randomizedQuestions = shuffleArray([...exam.questions]).map((q: any) => {
      const question: any = {
        _id: q._id,
        questionText: q.questionText,
        options: shuffleArray([...q.options]), // optional: shuffle options
      };

      // Staff can also see correctAnswer
      if (userRole === "0") {
        question.correctAnswer = q.correctAnswer;
      }

      return question;
    });

    res.json({
      subject: exam.subject,
      title: exam.title,
      startTime: startTimeWAT,
      endTime: endTimeWAT,
      totalQuestions: randomizedQuestions.length,
      questions: randomizedQuestions,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching exam", error });
  }
};


// ✅ Students submit answers
export const submitExamAnswers = async (req: any, res: Response) => {
  try {
    const { answers } = req.body; // answers = [{questionId, selectedAnswer}]
    const { examId } = req.params;
    const studentId = req.user.id;

    // Prevent duplicate submission
    const existing = await Submission.findOne({ exam: examId, student: studentId });
    if (existing)
      return res.status(400).json({ message: "You have already submitted this exam" });

    const exam: any = await Exam.findById(examId).populate("questions").lean();
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    // Calculate score and format answers for DB
    let score = 0;
    const answersToSave = answers.map((ans: any) => {
      const question = exam.questions.find((q: any) => q._id.toString() === ans.questionId);
      if (question && question.correctAnswer === ans.selectedAnswer) score++;
      return {
        question: ans.questionId, // <--- save as ObjectId reference
        selectedAnswer: ans.selectedAnswer
      };
    });

    const submission = await Submission.create({
      exam: examId,
      subject: exam.subject,
      title: exam.title,
      student: studentId,
      answers: answersToSave,
      score,
    });

    res.json({ message: "Submission successful", score });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error submitting exam", error });
  }
};


// ✅ Staff gets all submissions for an exam
export const getExamSubmissions = async (req: any, res: Response) => {
  try {
    const { examId } = req.params;
    const staffId = req.user.id;

    // Check if the exam belongs to this staff
    const exam = await Exam.findOne({ _id: examId, createdBy: staffId });
    if (!exam)
      return res
        .status(403)
        .json({ message: "You are not authorized to view this exam’s submissions" });

    // Get all submissions with student details
    const submissions = await Submission.find({ exam: examId })
      .populate("student", "fullname matricNumber") // assuming user model has name & email
      .populate("answers.question", "questionText correctAnswer options")
      .lean();

    res.json({ examId, totalSubmissions: submissions.length, submissions });
  } catch (error) {
    res.status(500).json({ message: "Error fetching submissions", error });
  }
};

export const deleteExam = async (req: any, res: Response) => {
  try {
    const { examId } = req.params;
    const staffId = req.user.id;

    const exam = await Exam.findOne({ _id: examId, createdBy: staffId });
    if (!exam) return res.status(404).json({ message: "Exam not found or not yours" });

    // Optional: delete related submissions and questions
    await Submission.deleteMany({ exam: examId });
    await Question.deleteMany({ _id: { $in: exam.questions } });

    await exam.deleteOne();

    res.json({ message: "Exam and related data deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting exam",error });
  }
};




