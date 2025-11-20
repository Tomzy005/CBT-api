// models/Exam.ts
import mongoose, { Schema, Document } from "mongoose";

export interface ExamInterface extends Document {
  title: string;
  department: string,
  subject: string,
  questions: mongoose.Types.ObjectId[];
  createdBy: mongoose.Types.ObjectId;
   startTime: Date; 
   endTime: Date;  
}




