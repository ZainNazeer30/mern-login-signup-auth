import express from "express"
import { loginUser, signupUser } from "../Controllers/userController.js";

const router = express.Router();

router.post('/signup', signupUser)
router.post('/login', loginUser)

export default router;