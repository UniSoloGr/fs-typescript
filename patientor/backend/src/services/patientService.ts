import data from '../../data/patients.ts';
import type { NonSensitivePatientEntry, PatientEntry } from '../types.ts';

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

export default {
    getEntries,
    getNonSensitiveEntries
};