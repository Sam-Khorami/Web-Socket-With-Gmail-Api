import validator from 'validator';


export const passwordValidator = (password: string) => {

    if (!validator.isLength(password, { min:3 })) return false;

    const isUpperCase = /[A-Z]/.test(password);
    const isLowerCase = /[a-z]/.test(password);
    const isNumber = /[0-9]/.test(password);
    const isSymbol = /[`~!@#$%^&*()_+=-]/.test(password);

    if (!isUpperCase || !isLowerCase || !isNumber || !isSymbol) return false;

    return true;

}