import mongoose, {model, Schema, Types} from "mongoose";
import { QuestionInterface } from "../types/question";


const QuestionSchema = new Schema<QuestionInterface>({
  questionText: { type: String, required: true },
  options: { type: [String], required: true },
  correctAnswer: { type: String, required: true },
});



export const Question = model("Question", QuestionSchema);