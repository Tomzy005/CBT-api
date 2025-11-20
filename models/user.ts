import mongoose, { model, Schema, Types } from "mongoose";
import bcrypt from "bcrypt";

interface UserInterface {
  password: string; // use small letters to define types for intefaces, using capital letters signify a constructor
  email: string;
  phoneNumber: number;
  fullName: string;
  gender: string;
  dateOfBirth: Date;
  address: string;
  stateOfOrigin: string;
  yearOfAddmission: string;
  department: string;
  subjects: string[];
  level : number;
  matricNumber: string;
  passwordTrial: number;
  status: string;
  role: string,
  staffId: string;
  designation: string;
  employmentType: string;
  dateOfHire: Date;
  salary: number;
  Qualification: string;
  specialization: string;
  yearsOfExperience: number;
  subjectsTaught: string;
  historyList: Types.ObjectId[];
}

export enum userStatus {
  blocked,
  active,n
};
export enum userRole {
  staff,
  student,
}

const UserSchema: Schema<UserInterface> = new Schema({
  email: {
    type: String,
    unique: true,
  },
  password: {
    type: String,
  },
  phoneNumber: {
    type: Number,
    maxlength: 11,
    minlength: 11,
    unique: true,
  },
  fullName: {
    type: String,
  },
  department:{
    type: String,
   
  }, 
  subjects:[
    {
       type: String,
     
    }
   ],
  
  
  gender:{
    type: String,
  },

  dateOfBirth: {
    type: Date,
  },
  address: {
    type: String,
  },
  stateOfOrigin: {
    type: String,
  },
  yearOfAddmission: {
    type: String,
  },

  matricNumber: {
    type: String,
    unique: true,
    sparse : true,
  },

  staffId: {
    type: String,
    unique: true,
    sparse : true,
  },

  level :{
    type: Number,
    defaultValue: 100,
  },

  passwordTrial: {
    type: Number,
    defaultValue: 5,
  },
  status: {
    type: String,
    enum: userStatus,
    defaultValue: userStatus.active.toString(),
  },
  role: {
    type: String,
    enum: userRole,
    required : true,
  },

  designation: {
    type: String,
  },

  employmentType: {
    type: String,
  },
  dateOfHire: {
    type: Date,
  },

  salary: {
    type: Number,
  },

  Qualification: { 
    type: String,
  },

  specialization: {
    type: String,
  },

  yearsOfExperience: {
    type: Number,
  },

  subjectsTaught: {
    type: String,
  },

  historyList: [{ type: mongoose.Schema.Types.ObjectId, ref: "Histories" }],
});

UserSchema.pre("save", async function (next) {
  const user = this;
  if (user.isModified("password")) {
    user.password = await bcrypt.hash(user.password, 10);
  }
  
  next();
});

export const User = model("Users", UserSchema);
