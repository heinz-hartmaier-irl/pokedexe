const mongoose = require('mongoose');

let validateEmail = function(email) {
//expression régulière
let re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
return re.test(email)
};

const userSchema = new mongoose.Schema({
        firstName: String,
        lastName: String,
        email: {type: String,
            required: true,
            unique: true,
            //seul ça est nouveau
            validate: [validateEmail, 'Please fill a valid email address']
            },
        password: String
    });
    userSchema.pre('save', function(next){
        if (this.firstName) {
        this.firstName = this.firstName[0].toUpperCase() + this.firstName.slice(1).toLowerCase();
    }
    if (this.lastName) {
        this.lastName = this.lastName.toUpperCase();
    }
    next();
    })
const userModel = mongoose.model('Users', userSchema);

module.exports = userModel
