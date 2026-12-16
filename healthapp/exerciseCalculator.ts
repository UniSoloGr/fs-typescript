import { isNotNumber } from "./utils.ts";

interface UserInput {
    target: number;
    values: number[];
}

interface Result {
  periodLength: number,
  trainingDays: number,
  success: boolean,
  rating: number,
  ratingDescription: string,
  target: number,
  average: number
}

const parseArguments = (args: string[]): UserInput => {
    if (args.length < 4) {
    throw new Error('Not enough arguments');
    }

    const userArgs = args.slice(2).map(Number);
    
    if (userArgs.some((number) => isNotNumber(number))) {
        throw new Error('Provided values were not numbers');
    } else {
        return {
            target: userArgs[0],
            values: userArgs.slice(1),
        };
    }
};

export const calculateExercises = (targetHours: number, trainingHours: number[]): Result => {
    const getRating = (targetAverageRatio: number) => {
        if (targetAverageRatio >= 1) return 3;
        if (targetAverageRatio > 0.75) return 2;
        return 1;
    };

    const periodLength = trainingHours.length;
    const trainingDays = trainingHours.filter((trainingDay) => (trainingDay > 0)).length;
    const averageTrainingTime = periodLength === 0
        ? 0
        : trainingHours.reduce((sum, num) => sum + num, 0) / periodLength;

    const ratio = targetHours > 0 ? averageTrainingTime / targetHours : 1;
    const rating = getRating(ratio);
    const ratingDescription = {
        1: 'it is time to lock in!',
        2: 'well done, but still could do better',
        3: 'great job!'
    };

    return {
        periodLength: trainingHours.length,
        trainingDays: trainingDays,
        success: averageTrainingTime >= targetHours,
        rating: rating,
        ratingDescription: ratingDescription[rating],
        target: targetHours,
        average: averageTrainingTime,
    };
};

try {
    const {target, values} = parseArguments(process.argv);
    console.log(calculateExercises(target, values));
} catch (error: unknown) {
    let errorMessage = 'Something bad happened.';
    if (error instanceof Error) {
        errorMessage += ' Error: ' + error.message;
    }
    console.log(errorMessage);
}