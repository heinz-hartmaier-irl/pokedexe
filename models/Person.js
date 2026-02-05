
const express = require('express');
const app = express();
const axios = require('axios');

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

class MinorPerson extends Person{
  constructor(name, age){
    if (age <= 18) {
      throw new Error("L'age doit être inférieur à 18 ans pour une personne minor, cette personne à "+ age );
    }
    super(name, age);
  }

  setAge(age) {
    if (age <= 18) {
      throw new Error("L'age doit être inférieur à 18 ans pour une personne minor, cette personne à "+ age );
    }
    super.setAge(age); 
  }
}

class PersonDAO {
  get50Random() {
    return axios.get('https://randomuser.me/api/?results=50')
      .then(response => {
        const users = response.data.results;
        return users.map(u => {
          const name = `${u.name.first} ${u.name.last}`;
          const age = u.dob.age; // âge de l’utilisateur
          // Si moins de 18, créer MinorPerson
          if (age < 18) {
            return new MinorPerson(name, age);
          } else {
            return new Person(name, age);
          }
        });
      });
  }
}

module.exports = Person;
module.exports = PersonDAO;
module.exports = MinorPerson;