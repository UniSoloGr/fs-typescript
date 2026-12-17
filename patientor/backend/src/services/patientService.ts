import { v1 as uuid } from 'uuid';
import data from '../../data/patients.ts';
import type { NewPatientEntry, NonSensitivePatientEntry, PatientEntry } from '../types.ts';

const getEntries = (): PatientEntry[] => {
    return data;
};

const getNonSensitiveEntries = (): NonSensitivePatientEntry[] => {
    return data.map(({ id, name, dateOfBirth, gender, occupation}) => ({
        id,
        name,
        dateOfBirth,
        gender,
        occupation
    }));
};

const addNewPatient = ( entry: NewPatientEntry): PatientEntry => {
    const id = uuid();
    const NewPatientEntry = {
        id,
        ...entry
    };
    data.push(NewPatientEntry);
    return NewPatientEntry;
};

export default {
    getEntries,
    getNonSensitiveEntries,
    addNewPatient
};