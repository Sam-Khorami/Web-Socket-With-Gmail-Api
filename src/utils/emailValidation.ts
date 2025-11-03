import validator from 'validator';


export const emailValidator = (email: string) => {

    if (!validator.isEmail(email)) return false;

    return true;

}