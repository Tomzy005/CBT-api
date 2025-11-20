import mongoose, {model, Schema, Types} from "mongoose";
import { SubjectInterface } from "../types/subject";

const SubjectSchema = new Schema<SubjectInterface>({
    name:{type: String, unique: true},
    department: {type: String}
});


export const Subject = model("Subject", SubjectSchema);