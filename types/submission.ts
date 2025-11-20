// models/Submission.ts
import mongoose, { Schema, Document } from "mongoose";

export interface SubmissionInterface extends Document {
  exam: mongoose.Types.ObjectId;
  subject: string;   // <-- ADD THIS
  title: string;
  student: mongoose.Types.ObjectId;
  answers: {
    question: mongoose.Types.ObjectId;
    selectedAnswer: string;
  }[];
  score?: number;
}




