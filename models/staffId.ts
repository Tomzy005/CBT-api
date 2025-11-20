import { model, Schema } from "mongoose";

interface StaffIdSchema {
  staffId: Number;
  firstName: String;
  lastName: String;
  middleName: String;
}
enum somthing {
  Male,
  Femaale,
}

const StaffIdSchema: Schema<StaffIdSchema> = new Schema({
  // unique: bool, requrired: bool, type: Data type, match: regex expression, defaultValue: depends on the Type of the field
  staffId: {
    type: String,
    unique: true,
  },
  firstName: { type: String },
  lastName: { type: String },
  middleName: { type: String },
});

export const StaffId = model("StaffId", StaffIdSchema);