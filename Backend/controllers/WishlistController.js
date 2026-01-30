const { db } = require('../db.js');
const UUID = require('uuid');


const getWishlist = async (wishlistID) => {
    const wishlist = await db.wishlists.findByPk(wishlistID);
    return wishlist || null;
};


const getWishlistForUser = async (userID) => {
  return await db.wishlists.findOne({ where: { userID } });
};


const getOrCreateWishlistForUser = async (userID) => {
  let wishlist = await getWishlistForUser(userID);
  if (wishlist) return wishlist;

  wishlist = await db.wishlists.create({
    WishlistID: UUID.v4(),
    userID,
  });

  return wishlist;
};


exports.getByID = async (req, res) => {
    const { wishlistID } = req.params;
    const wishlist = await getWishlist(wishlistID);
    if (!wishlist) return res.status(404).send({ error: 'Wishlist not found' });

    const wishlistItems = await db.wishlistItems.findAll({
        where: { wishlistID: wishlist.WishlistID },
        include: {
            model: db.items,
            attributes: [
            'ItemID',
            'Name',
            'Description',
            'Condition',
            'Collection',
            'Rarity',
            'ReleaseYear',
            'ItemType',
            ],
        },
        order: [['addedAt', 'DESC']],
        });

        const response = wishlistItems.map(entry => ({
        ...(entry.item?.dataValues || entry.Item?.dataValues || {}),
        addedAt: entry.addedAt,
        }));


    res.status(200).send(response);
};


exports.getForUser = async (req, res) => {
  const { userID } = req.params;

  const wishlist = await getWishlistForUser(userID);
  if (!wishlist) return res.status(200).send([]);

  const wishlistItems = await db.wishlistItems.findAll({
    where: { wishlistID: wishlist.WishlistID },
    include: { model: db.items },
    order: [['addedAt', 'DESC']],
  });

  const response = wishlistItems.map(entry => ({
    ...(entry.item?.dataValues || entry.Item?.dataValues || {}),
    addedAt: entry.addedAt,
  }));

  return res.status(200).send(response);
};


exports.addItemForUser = async (req, res) => {
  const { userID } = req.params;
  const { itemID } = req.body;

  if (!itemID) return res.status(400).send({ error: 'itemID is required' });

  const item = await db.items.findByPk(itemID);
  if (!item) return res.status(404).send({ error: 'Item not found' });

  const wishlist = await getOrCreateWishlistForUser(userID);

  const exists = await db.wishlistItems.findOne({
    where: { wishlistID: wishlist.WishlistID, itemID },
  });

  if (exists) return res.status(200).send({ message: 'Item already in wishlist' });

  await db.wishlistItems.create({
    wishlistID: wishlist.WishlistID,
    itemID,
    addedAt: new Date(),
  });

  return res.status(201).send({ message: 'Item added to wishlist' });
};


exports.removeItemForUser = async (req, res) => {
  const { userID, itemID } = req.params;

  const wishlist = await getWishlistForUser(userID);
  if (!wishlist) return res.status(404).send({ error: 'Wishlist not found' });

  const deleted = await db.wishlistItems.destroy({
    where: { wishlistID: wishlist.WishlistID, itemID },
  });

  if (!deleted) return res.status(404).send({ error: 'Item not found in wishlist' });

  return res.status(204).send();
};


exports.deleteForUser = async (req, res) => {
  const { userID } = req.params;

  const wishlist = await getWishlistForUser(userID);
  if (!wishlist) return res.status(204).send();

  await db.wishlistItems.destroy({ where: { wishlistID: wishlist.WishlistID } });
  await wishlist.destroy();

  return res.status(204).send();
};

exports.getAllWishlists = async (req, res) => {
  const wishlists = await db.wishlists.findAll({
    attributes: ['WishlistID', 'userID'],
  });

  if (!wishlists.length) {
    return res.status(404).send({ error: 'No wishlists found' });
  }

  res.status(200).send(wishlists);
};