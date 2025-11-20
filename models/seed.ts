import { ConnectToDb } from "../config/db";
import { Matric } from "./matric";
import { StaffId } from "./staffId";
import { Subject } from "./subjects";
require("dotenv").config();
import { User, userRole, userStatus } from "./user";

const MatricArrays = [
  { matricNumber: "CSC/2023/001", firstName: "John", middleName: "Paul", lastName: "Doe" },
  { matricNumber: "CSC/2023/002", firstName: "Mary", middleName: "Grace", lastName: "Johnson" },
  { matricNumber: "CSC/2023/003", firstName: "James", middleName: "Lee", lastName: "Smith" },
  { matricNumber: "CSC/2023/004", firstName: "Sarah", middleName: "Ann", lastName: "Williams" },
  { matricNumber: "CSC/2023/005", firstName: "David", middleName: "Mark", lastName: "Brown" },
  { matricNumber: "CSC/2023/006", firstName: "Linda", middleName: "Marie", lastName: "Jones" },
  { matricNumber: "CSC/2023/007", firstName: "Michael", middleName: "Scott", lastName: "Miller" },
  { matricNumber: "CSC/2023/008", firstName: "Elizabeth", middleName: "Jane", lastName: "Davis" },
  { matricNumber: "CSC/2023/009", firstName: "Daniel", middleName: "James", lastName: "Garcia" },
  { matricNumber: "CSC/2023/010", firstName: "Sophia", middleName: "Rose", lastName: "Rodriguez" },
  { matricNumber: "CSC/2023/011", firstName: "Matthew", middleName: "George", lastName: "Martinez" },
  { matricNumber: "CSC/2023/012", firstName: "Emma", middleName: "Louise", lastName: "Hernandez" },
  { matricNumber: "CSC/2023/013", firstName: "Andrew", middleName: "Alexander", lastName: "Lopez" },
  { matricNumber: "CSC/2023/014", firstName: "Olivia", middleName: "Kate", lastName: "Gonzalez" },
  { matricNumber: "CSC/2023/015", firstName: "Joseph", middleName: "Francis", lastName: "Wilson" },
  { matricNumber: "CSC/2023/016", firstName: "Isabella", middleName: "Faith", lastName: "Anderson" },
  { matricNumber: "CSC/2023/017", firstName: "Anthony", middleName: "Peter", lastName: "Thomas" },
  { matricNumber: "CSC/2023/018", firstName: "Charlotte", middleName: "Hope", lastName: "Taylor" },
  { matricNumber: "CSC/2023/019", firstName: "Christopher", middleName: "Paul", lastName: "Moore" },
  { matricNumber: "CSC/2023/020", firstName: "Mia", middleName: "Claire", lastName: "Jackson" }
];


const staffIdArrays = [
  { staffId: "STF/2023/001", firstName: "John", middleName: "Paul", lastName: "Doe" },
  { staffId: "STF/2023/002", firstName: "Mary", middleName: "Grace", lastName: "Johnson" },
  { staffId: "STF/2023/003", firstName: "James", middleName: "Lee", lastName: "Smith" },
  { staffId: "STF/2023/004", firstName: "Sarah", middleName: "Ann", lastName: "Williams" },
  { staffId: "STF/2023/005", firstName: "David", middleName: "Mark", lastName: "Brown" },
  { staffId: "STF/2023/006", firstName: "Linda", middleName: "Marie", lastName: "Jones" },
  { staffId: "STF/2023/007", firstName: "Michael", middleName: "Scott", lastName: "Miller" },
  { staffId: "STF/2023/008", firstName: "Elizabeth", middleName: "Jane", lastName: "Davis" },
  { staffId: "STF/2023/009", firstName: "Daniel", middleName: "James", lastName: "Garcia" },
  { staffId: "STF/2023/010", firstName: "Sophia", middleName: "Rose", lastName: "Rodriguez" },
  { staffId: "STF/2023/011", firstName: "Matthew", middleName: "George", lastName: "Martinez" },
  { staffId: "STF/2023/012", firstName: "Emma", middleName: "Louise", lastName: "Hernandez" },
  { staffId: "STF/2023/013", firstName: "Andrew", middleName: "Alexander", lastName: "Lopez" },
  { staffId: "STF/2023/014", firstName: "Olivia", middleName: "Kate", lastName: "Gonzalez" },
  { staffId: "STF/2023/015", firstName: "Joseph", middleName: "Francis", lastName: "Wilson" },
  { staffId: "STF/2023/016", firstName: "Isabella", middleName: "Faith", lastName: "Anderson" },
  { staffId: "STF/2023/017", firstName: "Anthony", middleName: "Peter", lastName: "Thomas" },
  { staffId: "STF/2023/018", firstName: "Charlotte", middleName: "Hope", lastName: "Taylor" },
  { staffId: "STF/2023/019", firstName: "Christopher", middleName: "Paul", lastName: "Moore" },
  { staffId: "STF/2023/020", firstName: "Mia", middleName: "Claire", lastName: "Jackson" }
];

const subjectArrays =[
   // Science
    { name: "Mathematics", department: "Science" },
    { name: "Physics", department: "Science" },
    { name: "Chemistry", department: "Science" },
    { name: "Biology", department: "Science" },
    { name: "Geography", department: "Science" },
    { name: "Computer Science", department: "Science" },
    { name: "Further Mathematics", department: "Science" },

    // Art
    { name: "Literature in English", department: "Art" },
    { name: "Government", department: "Art" },
    { name: "History", department: "Art" },
    { name: "Christian Religious Studies", department: "Art" },
    { name: "Fine Art", department: "Art" },
    { name: "Music", department: "Art" },

    // Commercial
    { name: "Accounting", department: "Commercial" },
    { name: "Commerce", department: "Commercial" },
    { name: "Business Management", department: "Commercial" },
    { name: "Economics", department: "Commercial" },
    { name: "Marketing", department: "Commercial" },
    { name: "Office Practice", department: "Commercial" },

    // Optional shared subjects
    { name: "English Language", department: "All" },
    { name: "Civic Education", department: "All" },
    { name: "Yoruba Language", department: "All" },
    { name: "French Language", department: "All" },
    { name: "Physical Health Education", department: "All" },
  
  ];

export const createMatrics = async () => {
  await Matric.deleteMany(); // this wwill delete all records in the matric table
  console.log("Matric deleted");
  await Matric.insertMany(MatricArrays); // this will insert all the matricArrays in the bvn table
  console.log("Matric inserted");
};
export const createSatffIds = async () => {
  await StaffId.deleteMany(); // this wwill delete all records in the staffId table
  console.log("staffIds deleted");
  await StaffId.insertMany(staffIdArrays); // this will insert all the staffIdArrays in the nin table
  console.log("staffIds inserted");
};
export const createSubjects = async () => {
  await Subject.deleteMany(); // this wwill delete all records in the subjetcs table
  console.log(" deleted");
  await Subject.insertMany(subjectArrays); // this will insert all the SubjectArrays in the subjects table
  console.log("Subject inserted");
};


export const createAdminUser = async () => {
  await User.create({
    email: "admin@oldSkull.com",
    password: "_oldSkul@dev001/",
    phoneNumber: 37583298642,
    staffId: "STF/2023/020",
    fullName: "Tomzy Admin",
    dateOfBirth: new Date(),
    address: "275, Pryor St SW Atlanta, GA, 30303, United States",
    stateOfOrigin: "Atlanta",
    status: userStatus.active,
    role: userRole.staff,
    subjectsTaught: "Mathematics",
    passwordTrial: 5,
    designation : "Vice Chancellor",
	  Qualification : "Phd. Mathematics",
  });
};



const seedData = async () => {
  try {
    await ConnectToDb();

    await createMatrics();
    await createSubjects();
    await createAdminUser();
    await createSatffIds();

    console.log("Created all dummy data ✅");
  } catch (err) {
    console.error("Seeding failed ❌", err);
  } finally {
    process.exit(0); // 👈 close the process, otherwise ts-node-dev may hang
  }
};

seedData();
