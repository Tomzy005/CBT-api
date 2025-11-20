// models/Question.ts
import mongoose, { Schema, Document } from "mongoose";

export interface QuestionInterface extends Document {
  questionText: string;
  options: string[];
  correctAnswer: string; // can also be index-based if you prefer
}


