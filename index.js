function generatePassword(length,includeLowerCase,includeUpperCase,includeNumbers,includeSymbols) {

    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%&*()_+-=';

    let allowedChars = '';
    let password = '';

    allowedChars = allowedChars + (includeLowerCase ? lowerCaseChars : '');
    allowedChars = allowedChars + (includeUpperCase ? upperCaseChars : '');
    allowedChars = allowedChars + (includeNumbers ? numbers : '');
    allowedChars = allowedChars + (includeSymbols ? symbols : '');

    if (length <= 0) {
        return `(Password length must be at least 1)`
    }

    if (allowedChars.length === 0) {
        return `(Atleast 1 set of character must need to be selected)`
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length + 1)
        console.log(randomIndex)
        password = password + allowedChars[randomIndex]
        
    }

    return password;
}

const passwordLength = 10;
const includeLowerCase = true;
const includeUpperCase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(passwordLength, includeLowerCase, includeUpperCase, includeNumbers, includeSymbols);
console.log(`Generated password: ${password}`);