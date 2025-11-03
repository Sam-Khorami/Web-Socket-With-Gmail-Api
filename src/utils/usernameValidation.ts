import validator from 'validator';


export const usernameValidator = (username: string) => {

    if (!validator.isLength(username, { min:3 })) return false;

    return true;

}