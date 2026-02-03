const userModel = require('../models/users.model')

exports.createUser = (req,res) => {
    userModel.create(req.body)
        .then((result) => {
        res.status(201).send({id: result._id});
        })
        .catch((err)=>{
        res.status(400).send(err);
        } );
}

exports.getUserById = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user) return res.status(404).send({ message: 'Utilisateur non trouvé' });
    res.status(200).send(user);
  } catch (err) {
    res.status(400).send(err);
  }
};

exports.getUserByEmail = async (req, res) => {
  try {
    const user = await userModel.findOne({ email: req.params.email });
    if (!user) return res.status(404).send({ message: 'Utilisateur non trouvé' });
    res.status(200).send(user);
  } catch (err) {
    res.status(400).send(err);
  }
};

exports.deleteUserById = async (req, res) => {
  try {
    const user = await userModel.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).send({ message: 'Utilisateur non trouvé' });
    res.status(200).send({ message: 'Utilisateur supprimé', id: user._id });
  } catch (err) {
    res.status(400).send(err);
  }
};

exports.updateUserById = async (req, res) => {
    try {
        const user = await userModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!user) return res.status(404).send({ message: 'Utilisateur non trouvé' });
            res.status(200).send(user);
        } catch (err) {
            res.status(400).send(err);
        }
};
