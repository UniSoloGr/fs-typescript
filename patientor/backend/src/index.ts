import express from 'express';
import cors from 'cors';
import patientRouter from './routes/patients.ts';
import diagnosisRouter from './routes/diagnoses.ts';

const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/patients', patientRouter);
app.use('/api/diagnoses', diagnosisRouter);

const PORT = 3001;

app.get('/api/ping', (_req, res) => {
  console.log('someone pinged here');
  res.send('pong');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});