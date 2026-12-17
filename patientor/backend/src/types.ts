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

export interface Diagnosis {
    "code": string,
    "name": string,
    "latin"?: string
};