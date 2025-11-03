import { usernameValidator } from '../utils/usernameValidation';
import { emailValidator } from '../utils/emailValidation';
import { passwordValidator } from '../utils/passwordValidation';


export const validation = (username: string, email: string, password: string) => {

    const usernameValidation = usernameValidator(username);
    const emailValidation = emailValidator(email);
    const passwordValidation = passwordValidator(password);

    if (!usernameValidation || !emailValidation || !passwordValidation) return false;

    return true;
}