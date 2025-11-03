import bcrypt from 'bcrypt';


export const generateOtp = (length = 6) => {

    const otp = Math.floor(100000 + Math.random() * 900000).toString().slice(0, length);
    return otp;

};


export const hashOtp = async (otp: string) => {

    const hashedOtp = await bcrypt.hash(otp, 12);
    return hashedOtp;

};


export const compareOtp = async (otp: string, hashedOtp: string) => {

    const isTrue = await bcrypt.compare(otp, hashedOtp);
    if (!isTrue) return false;

    return true;
};