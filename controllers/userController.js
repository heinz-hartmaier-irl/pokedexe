const userService = require('../services/user.service');


exports.createUser = userService.createUser;  
exports.getUserById = userService.getUserById;
exports.getUserByEmail = userService.getUserByEmail;
exports.updateUserById = userService.updateUserById;
exports.deleteUserById = userService.deleteUserById;