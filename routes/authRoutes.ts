import express from "express";
import { authMiddleware, isStaff } from "../middlewares/authMiddleware";

import{
    registerUser,
    registerStaff,
    loginUserWithpassword,
    loginStaffWithpassword,
    forgotUserPassword,
    setUserpassword,

} from "../controllers/authController";

const router = express.Router();

router.route("/student-register").post(registerUser);
router.route("/staff-register").post(authMiddleware, isStaff, registerStaff);
router.route("/student-login").post(loginUserWithpassword);
router.route("/staff-login").post(loginStaffWithpassword);
router.route("/forgot-password").post(forgotUserPassword);
router.route("/set-password").put(setUserpassword);

module.exports = router;