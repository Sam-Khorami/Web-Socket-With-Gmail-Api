import { Request, Response } from 'express';
import { users, otps } from '../models/index';
import { validation } from '../utils/validation';
import { generateOtp, hashOtp, compareOtp } from '../utils/generateOtp';
import { transporter } from '../utils/nodeMailerSetup';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
dotenv.config();


export const signUp = async (request: Request, response: Response) => {

    try {

        const { username, email, password } = request.body;
        if (!username || !email || !password) return response.status(400).json({ success: false, message: "Fields are requeired!" });

        const checkDB = await users.findOne({ where: { username: username } });
        if (checkDB) return response.status(409).json({ success: false, message: "User Already exists!" });

        const validate = validation(username, email, password);
        if (!validate) return response.status(400).json({ success: false, message: "Username or Email or Password are not valid" });

        const hashedPassword = await bcrypt.hash(password, 12);
        const saved = await users.create({ username: username, email: email, password: hashedPassword, role: "user" });

        const otp = generateOtp();
        const hashedOtp = await hashOtp(otp);
        const userId = saved.getDataValue("id");
        const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

        const otpSave = await otps.create({ userId: userId, otp: hashedOtp, expiresAt: expiresAt, isRevoked: false })
        const  mailOption = {

            from: process.env.EMAIL_USER || "",
            to: email,
            subject: "OTP Code",
            text: `This is your otp code: ${otp} Enter you code before it expires - you've got 2 minutes!`

        };

        transporter.sendMail(mailOption);
        console.log("The otp code has sent!");

        await otps.destroy({ where: { isRevoked: true } });
        return response.status(200).json({ success: true, message: "The otp code sent successfully!" });

    }


    catch(error) {

        console.log(error);
        return response.status(500).json({ success: false, message: "Error Occurred!" });

    }

}



export const otpVerification = async (request: Request, response: Response) => {

    const { username, otp } = request.body;
    if (!username || !otp) return response.status(400).json({ success: false, message: "Fields are requiered!" });

    const checkDB = await users.findOne({ where: { username: username } });
    if (!checkDB) return response.status(400).json({ success: false, message: "Username does not exists!" });

    const isVerified = checkDB.getDataValue("isVerified");
    if (isVerified) return response.status(200).json({ success: true, message: "You are already verified!" });

    const userId = checkDB.getDataValue("id");

    const expiration = await otps.findOne({ where: { userId: userId } });
    if (!expiration || expiration.getDataValue("expiresAt") < new Date(Date.now())) {

        await otps.update({ isRevoked: true }, { where: { userId: userId } });
        return response.status(410).json({ success: false, message: "OTP Code Expired!" });

    };

    const hashedOtp = expiration.getDataValue("otp");
    const check = await compareOtp(otp.toString(), hashedOtp);
    if (!check) return response.status(400).json({ success: false, message: "The otp code is incorrect!" });

    await users.update({ isVerified: true }, { where: { username: username } });
    await otps.update({ isRevoked: true }, { where: { userId: userId, isRevoked: false } });

    return response.status(200).json({ success: true, message: `The user with username = ${username} verified and logged in successfully` });
};