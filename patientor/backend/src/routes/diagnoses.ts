import express, { type Response } from 'express';
import diagnoseService from '../services/diagnosisService.ts';
import type { Diagnosis } from '../types.ts'; 

const diagnosisRouter = express.Router();

diagnosisRouter.get('/', (_req, res: Response<Diagnosis[]>) => {
  console.log("ok");
  res.send(diagnoseService.getEntries());
});

export default diagnosisRouter;
