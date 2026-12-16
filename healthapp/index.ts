import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import isNotNumber from './utils.ts';
const app = express();

app.get('/hello', (_req, res) => {
    res.send('hello');
})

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
        res.status(400).json({error: 'malformatted parameters'})
    }

    res.json(
        {
            weight: weight,
            height: height,
            bmi: calculateBmi(Number(height), Number(weight))
        }
    );
});


const PORT = 3003;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})