import {model, Schema, Types} from "mongoose";
import mongoose  from "mongoose";
import { ExamInterface } from "../types/exam";


const ExamSchema = new Schema<ExamInterface>({
  title: { type: String, required: true },
  department: {type: String},
  subject: {type: String},
  questions: [{ type: Schema.Types.ObjectId, ref: "Question" }],
  createdBy: { type: Schema.Types.ObjectId, ref: "Users"},
  startTime: { type: Date }, // optional start
   endTime: { type: Date },   // optional end
});



export const Exam = model("Exam", ExamSchema);