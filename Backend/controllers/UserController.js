const { db } = require('../db.js');
const Utilities = require('./Utilities.js');
const UUID = require('uuid');

const getUserOr404 = async (req, res) => {
  const userID = req.params.userID;

  const user = await db.users.findByPk(userID);
  if (!user) {
    res.status(404).json({ error: `User ID not found: ${userID}` });
    return null;
  }
  return user;
};

exports.getAllUsers = async (req, res) => {
  const users = await db.users.findAll();
  return res.status(200).json(users);
};

exports.getUserByID = async (req, res) => {
  const user = await getUserOr404(req, res);
  if (!user) return;
  return res.status(200).json(user);
};

exports.createUser = async (req, res) => {
  const { Username, Password, Email } = req.body;

  if (!Username || !Password || !Email) {
    return res.status(400).json({ error: 'Missing parameters.' });
  }

  const createdUser = await db.users.create({
    userID: UUID.v7(),
    Username,
    Password,
    Email,
  });

  return res
    .status(201)
    .location(`${Utilities.getBaseUrl(req)}/users/${createdUser.userID}`)
    .json(createdUser);
};

exports.deleteByID = async (req, res) => {
  const user = await getUserOr404(req, res);
  if (!user) return;

  await user.destroy();
  return res.sendStatus(204);
};

exports.modifyByID = async (req, res) => {
  const user = await getUserOr404(req, res);
  if (!user) return;

  const { Username, Password, Email } = req.body;

  if (!Username || !Password || !Email) {
    return res.status(400).json({ error: 'Missing parameters.' });
  }

  user.Username = Username;
  user.Password = Password;
  user.Email = Email;

  await user.save();

  return res
    .status(200)
    .location(`${Utilities.getBaseUrl(req)}/users/${user.userID}`)
    .json(user);
};

exports.getByEmail = async (req, res) => {
  const email = req.params.Email;

  if (!email) return res.status(400).json({ error: 'Email is required' });

  const user = await db.users.findOne({
    where: { Email: email },
    attributes: ['Username'],
  });

  if (!user) {
    return res.status(404).json({ error: `User not found by email: ${email}` });
  }

  return res.status(200).json(user);
};

