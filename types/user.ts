export interface registerUserPayload {
  email: string;
  password: string;
  phoneNumber: string;
  fullName: string;
  gender: string;
  dateOfBirth: Date;
  address: string;
  stateOfOrigin: string;
  department: string;
  subjects: string[];
  level : string;
  yearOfAddmission: string;
  matricNumber: string;
}

export interface registerStaffPayload {
  email: string;
  password: string;
  phoneNumber: number;
  fullName: string;
  gender: string;
  dateOfBirth: Date;
  address: string;
  stateOfOrigin: string;
  department: string;
  staffId: string;
  designation: string;
  employmentType: string;
  dateOfHire: Date;
  salary: number;
  Qualification: string; 
  specialization: string;
  yearsOfExperience: number;
  subjectsTaught: string;
}

export interface SetPasswordDecoded {
  id: string;
  email: string;
}

export interface UserDetiails {
  _id: string;
  email: string;
  phoneNumber: number;
  fullName: string;
  matricNumber: number;
  staffId: number,
  level: 100;
  status: number;

  
}
