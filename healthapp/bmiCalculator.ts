import { isNotNumber } from "./utils.ts";

interface Values {
    value1: number;
    value2: number
}

const parseArguments = (args: string[]): Values => {
    const argsLenght = 4;
    if (args.length < argsLenght) throw new Error('Not enough arguments');
    if (args.length > argsLenght) throw new Error('Too many arguments');

    if (!isNotNumber(args[2]) && !isNotNumber(args[3])) {
        return {
            value1: Number(args[2]),
            value2: Number(args[3]),
        };
    } else {
        throw new Error('Provided values were not numbers');
    }
};

export const calculateBmi = (height: number, weight: number): string => {
    const bmi = weight / (height / 100)**2;

    if (bmi < 16.0) return 'Underweight (Severe thinness)';
    if (bmi < 17.0) return 'Underweight (Moderate thinness)';
    if (bmi < 18.5) return 'Underweight (Mild thinness)';
    if (bmi < 25.0) return 'Normal range';
    if (bmi < 30.0) return 'Overweight (Pre-obese)';
    if (bmi < 35.0) return 'Obese (Class I)';
    if (bmi < 40.0) return 'Obese (Class II)';
    return 'Obese (Class III)';
};

if (process.argv[1] === import.meta.filename) {
    try {
        const { value1, value2 } = parseArguments(process.argv);
        console.log(calculateBmi(value1, value2));
    } catch (error: unknown) {
        let errorMessage = 'Something bad happened.';
        if (error instanceof Error) {
            errorMessage += ' Error: ' + error.message;
        }
        console.log(errorMessage);
    }
}