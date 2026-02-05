const Person = require('../models/Person');
const MinorPerson = require('../models/Person');

describe('Persone class', () =>{
    test("Test de la création d'une personne", () =>{
        const person = new Person ('Mark', 25);

        //Phase de vérification 
        expect(person.name).toBe("Mark");
        expect(person.age).toBe(25);

        expect(person).toBeInstanceOf(Person);
    })
})

describe('Minor class', () =>{
    test("test de cla création d'un personne mineur", () => {
        const mineur = new MinorPerson("Pididi", 15);

        expect(mineur.name).toBe("Pididi");
        expect(mineur.age).toBe( age < 18);

        expect(mineur).toBeInstanceOf(MinorPerson);
    })
})