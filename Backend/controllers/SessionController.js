const { db } = require("../db.js");

exports.newSession = async (req, res) => {
  if (req.session && req.session.userID) {
    return res.status(409).json({ error: 'Already logged in.' });
  }

  const { Email, Password } = req.body || {};
  if (!Email || !Password) {
    return res.status(400).json({ error: "Missing parameters." });
  }

  const user = await db.users.findOne({ where: { Email, Password } });
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  req.session.userID = user.userID;
  req.session.Username = user.Username;
  req.session.Email = user.Email;

  return res.status(200).json({
    ok: true,
    userID: user.userID,
    Username: user.Username,
    Email: user.Email,
  });
};


exports.logout = async (req, res) => {
  if (!req.session) {
    return res.sendStatus(200);
  }

  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to destroy session' });
    }

    res.clearCookie('connect.sid', {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      path: '/',
    });

    return res.sendStatus(200);
  });
};

exports.me = async (req, res) => {
  if (req.session && req.session.userID) {
    return res.status(200).json({
      ok: true,
      userID: req.session.userID,
      Username: req.session.Username,
      Email: req.session.Email,
    });
  }

  return res.status(200).json({ ok: false });
}