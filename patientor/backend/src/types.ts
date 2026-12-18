import { z } from "zod";

export const Gender = {
    Male: 'male',
    Female: 'female',
    Other: 'other',
};

export type Gender = typeof Gender[keyof typeof Gender];

export const NewPatientEntrySchema = z.object({
    name: z.string(),
    dateOfBirth: z.string(),
    ssn: z.string(),
    gender: z.enum(Gender),
    occupation: z.string(),
});

export type NewPatientEntry = z.infer<typeof NewPatientEntrySchema>;

export interface PatientEntry extends NewPatientEntry {
    id: string;
}

export type NonSensitivePatientEntry = Omit<PatientEntry, 'ssn'>;

export interface Diagnosis {
    "code": string,
    "name": string,
    "latin"?: string
};