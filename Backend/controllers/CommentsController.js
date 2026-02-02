const { db } = require('../db.js');
const Utilities = require('./Utilities.js');
const UUID = require('uuid');

const getItemIDParam = (req) => req.params.ItemID || req.params.itemID;

const requireAuth = (req, res) => {
  if (!req.session || !req.session.userID) {
    res.status(401).send({ error: 'Unauthorized (not logged in)' });
    return false;
  }
  return true;
};

const getItemOr404 = async (req, res) => {
  const itemID = getItemIDParam(req);

  const item = await db.items.findByPk(itemID);
  if (!item) {
    res.status(404).send({ error: `Item not found: ${itemID}` });
    return null;
  }
  return item;
};

const getCommentOr404 = async (req, res) => {
  const commentID = req.params.commentID;

  const comment = await db.comments.findByPk(commentID);
  if (!comment) {
    res.status(404).send({ error: `Comment not found: ${commentID}` });
    return null;
  }
  return comment;
};

exports.getByItemID = async (req, res) => {
  const item = await getItemOr404(req, res);
  if (!item) return;

  const itemID = getItemIDParam(req);

  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const pageSize = Math.min(Math.max(parseInt(req.query.pageSize || '20', 10), 1), 100);

  const sort = (req.query.sort || 'newest').toLowerCase();
  const direction = sort === 'oldest' ? 'ASC' : 'DESC';
  const offset = (page - 1) * pageSize;

  const comments = await db.comments.findAll({
    where: { ItemID: itemID },
    include: [
      {
        model: db.users,
        attributes: ['userID', 'Username'],
        required: false,
      },
    ],
    order: [['createdAt', direction]],
    limit: pageSize,
    offset,
  });

  const payload = comments.map((c) => {
    const u = c.User || c.user || c.users || null;

    return {
      commentID: c.commentID,
      itemID: c.ItemID,
      userID: c.userID,
      username: u?.Username ?? null,
      content: c.content,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
    };
  });

  return res.status(200).send(payload);
};

exports.createForItem = async (req, res) => {
  if (!requireAuth(req, res)) return;

  const item = await getItemOr404(req, res);
  if (!item) return;

  const itemID = getItemIDParam(req);

  if (!req.body || !req.body.content) {
    return res.status(400).send({ error: 'Missing parameter: content' });
  }

  const content = String(req.body.content).trim();
  if (content.length === 0) return res.status(400).send({ error: 'Content cannot be empty' });
  if (content.length > 2000) return res.status(400).send({ error: 'Content too long (max 2000)' });

  const createdComment = await db.comments.create({
    commentID: UUID.v7(),
    ItemID: itemID,
    userID: String(req.session.userID),
    content,
  });
  await createdComment.reload({
    include: [{ model: db.users, attributes: ['userID', 'Username'], required: false }],
  });

  const u = createdComment.User || createdComment.user || createdComment.users || null;

  const payload = {
    commentID: createdComment.commentID,
    itemID: createdComment.ItemID,
    userID: createdComment.userID,
    username: u?.Username ?? null,
    content: createdComment.content,
    createdAt: createdComment.createdAt,
    updatedAt: createdComment.updatedAt,
  };

  return res
    .status(201)
    .location(`${Utilities.getBaseUrl(req)}/item/${itemID}/comments/${createdComment.commentID}`)
    .send(payload);
};

exports.modifyByID = async (req, res) => {
  if (!requireAuth(req, res)) return;

  const item = await getItemOr404(req, res);
  if (!item) return;

  const itemID = getItemIDParam(req);

  const comment = await getCommentOr404(req, res);
  if (!comment) return;

  if (String(comment.ItemID) !== String(itemID)) {
    return res.status(404).send({ error: 'Comment not found for this item' });
  }

  if (String(comment.userID) !== String(req.session.userID)) {
    return res.status(403).send({ error: 'Forbidden (not comment owner)' });
  }

  if (!req.body || !req.body.content) {
    return res.status(400).send({ error: 'Missing parameter: content' });
  }

  const content = String(req.body.content).trim();

  if (content.length === 0) return res.status(400).send({ error: 'Content cannot be empty' });
  if (content.length > 2000) return res.status(400).send({ error: 'Content too long (max 2000)' });

  comment.content = content;
  await comment.save();

  return res
    .status(200)
    .location(`${Utilities.getBaseUrl(req)}/item/${itemID}/comments/${comment.commentID}`)
    .send(comment);
};

exports.deleteByID = async (req, res) => {
  if (!requireAuth(req, res)) return;

  const item = await getItemOr404(req, res);
  if (!item) return;

  const itemID = getItemIDParam(req);

  const comment = await getCommentOr404(req, res);
  if (!comment) return;

  if (String(comment.ItemID) !== String(itemID)) {
    return res.status(404).send({ error: 'Comment not found for this item' });
  }

  if (String(comment.userID) !== String(req.session.userID)) {
    return res.status(403).send({ error: 'Forbidden (not comment owner)' });
  }

  await comment.destroy();
  return res.sendStatus(204);
};
