type Gender = 'male' | 'female';

export interface Person {
    name: string;
    age: number;
    gender: Gender;
}

export interface Employee extends Person {
    company: string;
}

export function getPersons(): Person[];

export function personToString(person: Person | Employee): string;
