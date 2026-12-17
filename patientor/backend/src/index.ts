import express, { type Response } from 'express';
import cors from 'cors';
import diagnoseService from './services/diagnosisService.ts';
import patientService from './services/patientService.ts';
import type { Diagnosis, NonSensitivePatientEntry } from './types.ts';
import parseNewPatientEntry from './utils.ts';
const app = express();
app.use(express.json());
app.use(cors());

const PORT = 3001;

app.get('/api/diagnoses', (_req, res: Response<Diagnosis[]>) => {
  console.log("ok");
  res.send(diagnoseService.getEntries());
});

app.get('/api/patients', (_req, res: Response<NonSensitivePatientEntry[]>) => {
  res.send(patientService.getNonSensitiveEntries());
});

app.post('/api/patients', (req, res) => {
  try {
    console.log(req.body);
    const NewPatientEntry = parseNewPatientEntry(req.body);
    const addedPatientEntry = patientService.addNewPatient(NewPatientEntry);
    res.json(addedPatientEntry);
  } catch (error: unknown) {
    let errorMessage = 'Something went wrong.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    res.status(400).send(errorMessage);
  }
});

app.get('/api/ping', (_req, res) => {
  console.log('someone pinged here');
  res.send('pong');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});