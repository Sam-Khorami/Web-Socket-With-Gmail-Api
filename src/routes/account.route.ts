import express from 'express';
import { signUp, otpVerification } from '../controllers/accounts.controller';

const router = express.Router();


router.post("/signup", signUp);
router.post("/otp-verify", otpVerification);

export default router;