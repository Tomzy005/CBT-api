import { sendResultEmail } from "../config/email";
import { Exam } from "../models/exam";
import { Submission } from "../models/submission";
import { Request, Response } from "express";

export const sendExamResults = async (req: any, res: Response) => {
  try {
    const { examId } = req.params;
    const staffId = req.user.id;

    // Verify exam belongs to this staff
    const exam = await Exam.findOne({ _id: examId, createdBy: staffId });
    if (!exam) {
      return res.status(403).json({ message: "Not authorized to send results for this exam" });
    }

    // Get submissions with student info
    const submissions = await Submission.find({ exam: examId })
      .populate("student", "fullName email matricNumber")
      .lean();

    if (!submissions.length) {
      return res.status(404).json({ message: "No submissions found for this exam" });
    }

    // Send results to each student
    for (const sub of submissions) {
      const student = sub.student as any;
const html = `
<div style="
  background-color: #0a1f44;
  color: #e0e6f1;
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  padding: 30px;
  border-radius: 12px;
  max-width: 650px;
  margin: auto;
  box-shadow: 0 6px 18px rgba(0,0,0,0.35);
">
  
  <h3 style="
    color: #4da3ff;
    border-bottom: 2px solid #1e3a8a;
    padding-bottom: 12px;
    text-align: center;
    font-size: 22px;
    margin-top: 0;
  ">
    Hello ${student.fullName},
  </h3>

  <p style="
    font-size: 16px;
    line-height: 1.7;
    color: #d4dbee;
    margin-top: 20px;
  ">
    Below are your results for your recently completed exam.
  </p>

  <div style="
    background-color: #112b5c;
    border-left: 4px solid #4da3ff;
    padding: 18px 22px;
    border-radius: 8px;
    margin: 25px 0;
  ">

    <!-- Subject -->
    <p style="margin: 10px 0; font-size: 16px;">
      <b style="color: #4da3ff;">Subject:</b> ${exam.subject}
    </p>

    <!-- Title -->
    <p style="margin: 10px 0; font-size: 16px;">
      <b style="color: #4da3ff;">Exam Title:</b> ${exam.title}
    </p>

    <!-- Score -->
    <p style="margin: 10px 0; font-size: 16px;">
      <b style="color: #4da3ff;">Score:</b> ${sub.score}
    </p>

    <!-- Total Questions -->
    <p style="margin: 10px 0; font-size: 16px;">
      <b style="color: #4da3ff;">Total Questions:</b> ${exam.questions.length}
    </p>

    <!-- Start Time -->
    <p style="margin: 10px 0; font-size: 16px;">
      <b style="color: #4da3ff;">Start Time:</b> 
      ${new Date(exam.startTime).toLocaleString('en-NG', { timeZone: 'Africa/Lagos' })}
    </p>

    <!-- End Time -->
    <p style="margin: 10px 0; font-size: 16px;">
      <b style="color: #4da3ff;">End Time:</b> 
      ${new Date(exam.endTime).toLocaleString('en-NG', { timeZone: 'Africa/Lagos' })}
    </p>

  </div>

  <p style="
    font-size: 15px;
    text-align: center;
    color: #b8c4d8;
    margin-top: 20px;
  ">
    Thank you for participating in the exam!
  </p>

  <hr style="
    border: none;
    border-top: 1px solid #1e3a8a;
    margin: 35px 0;
  ">

  <div style="
    text-align: center;
    font-size: 13px;
    color: #9fb2cc;
  ">
    <p>— <span style="color: #4da3ff; font-weight: bold;">OldSkul</span> Exam System</p>
    <p>This is an automated email — please do not reply.</p>
    <p style="margin-top: 15px;">
      © ${new Date().getFullYear()} 
      <span style="color: #4da3ff; font-weight: bold;">OldSkul</span>. 
      All rights reserved.
    </p>
  </div>

</div>
`;




      await sendResultEmail(student.email, `Result Notification for ${exam.title}`, html);
    }

    res.json({ message: "Results sent successfully to all students" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error sending results", error });
  }
};
