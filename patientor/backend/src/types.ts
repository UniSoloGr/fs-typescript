export interface PatientEntry {
    "id": string,
    "name": string,
    "dateOfBirth": string,
    "ssn": string,
    "gender": string,
    "occupation": string
};

export interface NonSensitivePatientEntry {
    "id": string,
    "name": string,
    "dateOfBirth": string,
    "gender": string,
    "occupation": string
};

export type NewPatientEntry = Omit<PatientEntry, 'id'>;

export interface Diagnosis {
    "code": string,
    "name": string,
    "latin"?: string
};

export const Gender = {
    Male: 'male',
    Female: 'female',
    Other: 'other',
};

export type Gender = typeof Gender[keyof typeof Gender];