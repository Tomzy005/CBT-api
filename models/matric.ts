import { model, Schema } from "mongoose";

interface MatricSchema {
  matricNumber: Number;
  firstName: String;
  lastName: String;
  middleName: String;
}
enum somthing {
  Male,
  Femaale,
}

const MatricSchema: Schema<MatricSchema> = new Schema({
  // unique: bool, requrired: bool, type: Data type, match: regex expression, defaultValue: depends on the Type of the field
  matricNumber: {
    type: String,
    unique: true,
  },
  firstName: { type: String },
  lastName: { type: String },
  middleName: { type: String },
});

export const Matric = model("Matric", MatricSchema);