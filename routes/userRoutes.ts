import express from "express"
import { authMiddleware, isStaff } from "../middlewares/authMiddleware"
import { isStudent } from "../middlewares/authMiddleware";
import{
    createExam,
    getMyExams,
    getExamQuestions,
    submitExamAnswers,
    getExamSubmissions,
    deleteExam ,
    // questions,
    // submitAnswer,
    // getSubmission,
} from "../controllers/examController";

import { sendExamResults } from "../controllers/resultController";

const router = express.Router();

router.route("/create-exams").post(authMiddleware, isStaff, createExam);
router.route("/exams").get(authMiddleware, getMyExams);
router.route("/exams/:examId").get(authMiddleware, getExamQuestions);
router.route("/exams/:examId/submit").post(authMiddleware, submitExamAnswers);
router.route("/exams/:examId/submissions").get(authMiddleware, isStaff, getExamSubmissions);
router.route("/exams/:examId").delete(authMiddleware, isStaff, deleteExam);
router.route("/:examId/send-results").post(authMiddleware, isStaff, sendExamResults);

// router.route("/exams/:examId/questions").post(authMiddleware, isStaff, setExamQuestions);
// router.route("/exams/:examId/questions").get(authMiddleware, questions);

module.exports = router;