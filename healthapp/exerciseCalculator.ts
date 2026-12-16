interface Result {
  periodLength: number,
  trainingDays: number,
  success: boolean,
  rating: number,
  ratingDescription: string,
  target: number,
  average: number
}

const calculateExercises = (trainingHours: number[], targetHours: number): Result => {
    const getRating = (targetAverageRatio: number) => {
        if (targetAverageRatio >= 1) return 3;
        if (targetAverageRatio > 0.75) return 2;
        return 1;
    }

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
    }

    return {
        periodLength: trainingHours.length,
        trainingDays: trainingDays,
        success: averageTrainingTime >= targetHours,
        rating: rating,
        ratingDescription: ratingDescription[rating],
        target: targetHours,
        average: averageTrainingTime,
    }
}

console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2))