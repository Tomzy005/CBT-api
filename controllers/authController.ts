import { Request, Response } from "express";
import { User, userStatus, userRole } from "../models/user";
import bcrypt from "bcrypt";
import { Matric } from "../models/matric";
import { StaffId } from "../models/staffId";
import { sendPinResetEmail } from "../config/email";
require("dotenv").config();
import jwt from "jsonwebtoken";
import { registerUserPayload, registerStaffPayload, SetPasswordDecoded } from "../types/user";
import { Subject } from "../models/subjects";




const jwtsecret = process.env.JWT_SECRET;

export const registerUser = async (req: any, res: Response) => {
  const {
    email,
    password,
    phoneNumber,
    department,
    subjects,
    fullName,
    gender,
    dateOfBirth,
    address,
    stateOfOrigin,
    matricNumber,
    yearOfAddmission,
  } = req.body as registerUserPayload;
  const user = req.user;
  console.log(user);

  try {
    const existingEmail = await User.findOne({ email }); // this finds a user with matching the email provided from the body
    if (existingEmail) {
      return res.status(400).json({
        message: "Email already taken",
      });
    }
    if (String(phoneNumber).length != 11) {
      return res.status(400).json({
        message: "Phone Number must be 11 digits",
      });
    }
    const existingPhoneNumber = await User.findOne({ phoneNumber });
    if (existingPhoneNumber) {
      return res.status(400).json({
        message: "Phone Number already taken",
      });
    }

    const existingMatric = await Matric.findOne({ matricNumber });
    if (!existingMatric) {
      return res.status(400).json({
        message: "invalid matric number",
      });
    }

    const validSubjects = await Subject.find({
      name: { $in: subjects },
      department: { $in: [department, "All"] }
    }).select("name");

    const validSubjectNames = validSubjects.map((s) => s.name);

    const invalidSubjects = subjects.filter(
      (s: string) => !validSubjectNames.includes(s)
    );

    if (invalidSubjects.length > 0) {
      return res.status(400).json({
        message: "Invalid subject selection detected.",
        invalidSubjects,
      });
    }

  
    
    const user = await User.create({
      // creates user
      email,
      password,
      phoneNumber,
      fullName,
      gender,
      dateOfBirth,
      address,
      stateOfOrigin,
      department,
      subjects,
      matricNumber,
      yearOfAddmission,
      status: userStatus.active,
      role: userRole.student,
      passwordTrial: 5,
      level: 100,
      
    });

    const roleMap: Record<number, string> = {
      0: "Staff",
      1: "Student",
    };

    const statusMap: Record<number, string> = {
      0: "Inactive",
      1: "Active",
      2: "Suspended",
    };

// Direct conversion
const readableRole = roleMap[Number(user.role)] || "Unknown";
const readableStatus = statusMap[Number(user.status)] || "Unknown";
    
  await user.save();

    return res.status(201).json({
      message: "User created successfully",
     user: { 
      email: user.email,
      phoneNumber: user.phoneNumber,
      fullName: user.fullName,
      gender: user.gender,
      dateOfBirth: user.dateOfBirth,
      address: user.address,
      stateOfOrigin: user. stateOfOrigin,
      department: user.department,
      subjects: user.subjects,
      matricNumber: user.matricNumber,
      yearOfAddmission,
      status: readableStatus,
      role: readableRole,
      level: user.level,
	  },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to register user",
      error,
    });
  }
};






export const loginUserWithpassword = async (req: Request, res: Response) => {
  const { password, matricNumber } = req.body;
  if (!jwtsecret) {
    return res.status(500).json({
      message: "jwt secret is not defined in env file",
    });
  }
  try {
    const user = await User.findOne({ matricNumber, role: userRole.student });
    if (!user) {
      return res.status(404).json({
        message: "User Not found",
      });
    }

    if (user.passwordTrial == 0) {
      user.status = userStatus.blocked.toString();
      await user.save();
      return res.status(403).json({
        message: `Account Blocked: Your portal account has been blocked due to multiple failed login attempts. Please contact the ICT Department or your school administrator to restore access.`,
      });
    }
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      user.passwordTrial = user.passwordTrial - 1;
      console.log(user);
      console.log(user.passwordTrial);
      await user.save();
      return res.status(404).json({
        message: `Incorrect Password. Trials remain: ${user.passwordTrial}`,
      });
    };

    const roleMap: Record<number, string> = {
      0: "Staff",
      1: "Student",
    };

    const token = jwt.sign(
      {
        id: user._id,
        matricNumber: user.matricNumber,
        level: user.level,
        email: user.email,
        fullname: user.fullName,
        role: roleMap[Number(userRole.student)],
      },
      jwtsecret,
      {
        expiresIn: "50mins",
      }
    );


    return res.status(201).json({
      message: "Logged in successfully",
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to login user",
      error,
    });
  }
};


export const registerStaff = async (req: any, res: Response) => {
  const {
    email,
    password,
    phoneNumber,
    fullName,
    gender,
    dateOfBirth,
    address,
    stateOfOrigin,
    staffId,
    department,
    designation,
    employmentType,
    dateOfHire,
    salary,
    Qualification,
    specialization,
    yearsOfExperience,
    subjectsTaught,
  } = req.body as registerStaffPayload;
  const user = req.user;
  console.log(user);
  try {
    const existingEmail = await User.findOne({ email }); // this finds a user with matching the email provided from the body
    if (existingEmail) {
      return res.status(400).json({
        message: "Email already taken",
      });
    }
    if (String(phoneNumber).length != 11) {
      return res.status(400).json({
        message: "Phone Number must be 11 digits",
      });
    }
    const existingPhoneNumber = await User.findOne({ phoneNumber });
    if (existingPhoneNumber) {
      return res.status(400).json({
        message: "Phone Number already taken",
      });
    }

    const existingStaff = await StaffId.findOne({ staffId });
    if (!existingStaff) {
      return res.status(400).json({
        message: "invalid staff id",
      });
    }

    const user = await User.create({
      // creates user
      email,
      password,
      phoneNumber,
      fullName,
      gender,
      dateOfBirth,
      address,
      stateOfOrigin,
      status: userStatus.active,
      role: userRole.staff,
	    staffId,
      department,
      designation,
      employmentType,
      dateOfHire,
      salary,
      Qualification,
      specialization,
      yearsOfExperience,
      subjectsTaught,
	    passwordTrial: 5,
      
    });

    const roleMap: Record<number, string> = {
      0: "Staff",
      1: "Student",
    };

    const statusMap: Record<number, string> = {
      0: "Inactive",
      1: "Active",
      2: "Suspended",
    };

// Direct conversion
const readableRole = roleMap[Number(user.role)] || "Unknown";
const readableStatus = statusMap[Number(user.status)] || "Unknown";

    await user.save();

    return res.status(201).json({
      message: "Staff created successfully",
      user: {
        email: user.email,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber,
        gender: user.gender,
        dateOfBirth: user.dateOfBirth,
        address: user.address,
        stateOfOrigin: user.stateOfOrigin,
        status: readableStatus,
        role: readableRole,
        staffId: user.staffId,
        department: user.department,
        designation: user.designation,
        employmentType: user.employmentType,
        dateOfHire: user.dateOfHire,
        salary: user.salary,
        Qualification: user.Qualification,
        specialization: user.specialization,
        yearsOfExperience: user.yearsOfExperience,
        subjectsTaught: user.subjectsTaught,
        
      },
  
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to register Staff",
      error,
    });
  }
};

export const loginStaffWithpassword = async (req: Request, res: Response) => {
  const { password, staffId } = req.body;
  if (!jwtsecret) {
    return res.status(500).json({
      message: "jwt secret is not defined in env file",
    });
  }
  try {
    const staff = await User.findOne({ staffId, role: userRole.staff});
    if (!staff) {
      return res.status(404).json({
        message: "Admin Not found",
      });
    }

    if (staff.passwordTrial == 0) {
      staff.status = userStatus.blocked.toString();
      await staff.save();
      return res.status(403).json({
        message: `Account Blocked: Your portal account has been blocked due to multiple failed login attempts. Please contact the ICT Department or your school administrator to restore access.`,
      });
    }
    const isValid = await bcrypt.compare(password, staff.password);
    if (!isValid) {
      staff.passwordTrial = staff.passwordTrial - 1;
      console.log(staff);
      console.log(staff.passwordTrial);
      await staff.save();
      return res.status(404).json({
        message: `Incorrect Password. Trials remain: ${staff.passwordTrial}`,
      });
    };

    const roleMap: Record<number, string> = {
      0: "Staff",
      1: "Student",
    };
   

    const token = jwt.sign(
      {
        id: staff._id,
        staffId: staff.staffId,
        highestQualification: staff.Qualification,
        email: staff.email,
        fullname: staff.fullName,
        role: roleMap[Number(userRole.staff)],
      },
      jwtsecret,
      {
        expiresIn: "120mins",
      }
    );

    return res.status(201).json({
      message: "Logged in successfully",
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to login user",
      error,
    });
  }
};

export const forgotUserPassword = async (req: Request, res: Response) => {
  const { email } = req.body;
  if (!jwtsecret) {
    return res.status(500).json({
      message: "jwt secret is not defined in env file",
    });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      jwtsecret,
      {
        expiresIn: "5mins",
      }
    );

    const resetUrl = `http://localhost:5173/auth/set-password?token=${token}`;
    await sendPinResetEmail(user.email, resetUrl, {
      expiresInMinutes: 5,
      name: user.fullName,
    });

    return res.status(200).json({
      message: "Email sent succesfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to send forgot pin email to user",
      error,
    });
  }
};

export const setUserpassword = async (req: Request, res: Response) => {
  const { token, password } = req.body;
  if (!jwtsecret) {
    return res.status(500).json({
      message: "jwt secret is not defined in env file",
    });
  }
  try {
    const decoded = jwt.verify(token, jwtsecret) as SetPasswordDecoded;
    console.log(decoded);
    const userId = decoded.id;
    const user = await User.findOne({ _id: userId });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.password = password;
    await user.save();

    return res.status(200).json({
      message: "Your password has been set",
    });
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        error: "Your password reset link is not valid",
      });
    }

    return res.status(500).json({
      message: "Failed to set password",
      error,
    });
  }
};