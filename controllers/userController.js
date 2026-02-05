const userService = require('../services/user.service');


exports.createUser = userService.createUser;  
exports.getUserById = userService.getUserById;
exports.getUserByEmail = userService.getUserByEmail;
exports.updateUserById = userService.updateUserById;
exports.deleteUserById = userService.deleteUserById;

exports.getUser = async (req, res) => {
  try {
    const userId = req.auth.userId;
    const user = await userService.getUserById(userId);

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};