import express, { type Request, type Response } from 'express';
import patientService from '../services/patientService.ts';
import { type NewPatientEntry, type PatientEntry, type NonSensitivePatientEntry } from '../types.ts';
import { newPatientParser, errorMiddleware } from '../middleware.ts';

const patientRouter = express.Router();

patientRouter.get('/', (_req, res: Response<NonSensitivePatientEntry[]>) => {
  res.send(patientService.getNonSensitiveEntries());
});

patientRouter.post('/', newPatientParser, (req: Request<unknown, unknown, NewPatientEntry>, res: Response<PatientEntry>) => {
  const addedEntry = patientService.addNewPatient(req.body);
  res.json(addedEntry);
});

patientRouter.use(errorMiddleware);

export default patientRouter;