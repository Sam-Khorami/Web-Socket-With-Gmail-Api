import nodeMailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

export const transporter = nodeMailer.createTransport({

    service: "gmail",
    auth: {

        user: process.env.EMAIL_USER || "",
        pass: process.env.EMAIL_PASS || ""

    }

});


transporter.verify((error, success) => {

    if (error) {

        console.log("We have error");
        console.log(error);

    }

    else {

        console.log(success);

    }

})