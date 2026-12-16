import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';
import isNotNumber from './utils.ts';
const app = express();

app.use(express.json());

app.get('/hello', (_req, res) => {
    res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const { height, weight } = req.query;
    if (
        !height ||
        !weight ||
        isNotNumber(height) ||
        isNotNumber(weight) ||
        Number(height) <= 0 ||
        Number(weight) <= 0 
    ) {
        res.status(400).json({error: 'malformatted parameters'});
    }

    res.json(
        {
            weight: Number(weight),
            height: Number(height),
            bmi: calculateBmi(Number(height), Number(weight))
        }
    );
});

app.post('/exercises', (req, res) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unused-vars
    const { daily_exercises, target } = req.body;

    if (!daily_exercises ||
        !target
    ) {
        res.status(400).json({error: 'parameters missing'});
        return;
    } else if (isNotNumber(target) ||
        Number(target) < 0 ||
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument
        daily_exercises.some((number: unknown) => isNotNumber(number))
    ) {
        res.status(400).json({error: 'malformatted parameters'});
        return;
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    res.json(calculateExercises(target, daily_exercises));
    return;
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});