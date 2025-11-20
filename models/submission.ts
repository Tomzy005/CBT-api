import mongoose, { model, Schema } from "mongoose";
import { SubmissionInterface } from "../types/submission";

const SubmissionSchema = new Schema<SubmissionInterface>({
  exam: { type: Schema.Types.ObjectId, ref: "Exam", required: true },
  subject: { type: String },   // <-- ADD THIS
  title: { type: String },
  student: { type: Schema.Types.ObjectId, ref: "Users" },
  answers: [
    {
      question: { type: Schema.Types.ObjectId, ref: "Question"},
      selectedAnswer: { type: String, required: true},
    },
  ],
  score: { type: Number },
});

export const Submission = model<SubmissionInterface>("Submission", SubmissionSchema);
