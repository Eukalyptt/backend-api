const { db } = require('../db.js');
const Utilities = require('./Utilities.js');
const UUID = require('uuid');

// Helper: fetch wishlist by ID
const getWishlist = async (wishlistID) => {
    const wishlist = await db.Wishlist.findByPk(wishlistID);
    return wishlist || null;
};

// =======================
// GET all wishlists (optional)
exports.getAll = async (req, res) => {
    const wishlists = await db.Wishlist.findAll();
    res.status(200).send(
        wishlists.map(w => ({ WishlistID: w.WishlistID, UserID: w.userID }))
    );
};

// GET all wishlists for a user
exports.getAllForUser = async (req, res) => {
    const { userID } = req.params;
    const wishlists = await db.Wishlist.findAll({ where: { userID } });
    if (!wishlists.length)
        return res.status(404).send({ error: 'No wishlists for this user' });

    res.status(200).send(
        wishlists.map(w => ({ WishlistID: w.WishlistID, UserID: w.userID }))
    );
};

// GET wishlist by ID with items
exports.getByID = async (req, res) => {
    const { wishlistID } = req.params;
    const wishlist = await getWishlist(wishlistID);
    if (!wishlist) return res.status(404).send({ error: 'Wishlist not found' });

    const wishlistItems = await db.WishlistItem.findAll({
        where: { wishlistID: wishlist.WishlistID },
        include: {
            model: db.Item,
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
        ...entry.Item.dataValues,  // Corrected to `Item`
        addedAt: entry.addedAt,
    }));

    res.status(200).send(response);
};

// CREATE a wishlist for a user
exports.createForUser = async (req, res) => {
    const { userID } = req.params;
    if (!userID) return res.status(400).send({ error: 'userID is required in path' });

    try {
        const newWishlist = await db.Wishlist.create({
            WishlistID: UUID.v7(),
            userID,
        });

        res.status(201).send({
            WishlistID: newWishlist.WishlistID,
            UserID: userID,
        });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};

// ADD item to wishlist
exports.addItem = async (req, res) => {
    const { wishlistID } = req.params;
    const { itemID } = req.body;

    if (!itemID) return res.status(400).send({ error: 'itemID is required' });

    const wishlist = await getWishlist(wishlistID);
    if (!wishlist) return res.status(404).send({ error: 'Wishlist not found' });

    const item = await db.Item.findByPk(itemID);
    if (!item) return res.status(404).send({ error: 'Item not found' });

    const exists = await db.WishlistItem.findOne({ where: { wishlistID, itemID } });
    if (exists) return res.status(400).send({ error: 'Item already in wishlist' });

    await db.WishlistItem.create({
        id: UUID.v7(),
        wishlistID,
        itemID,
        addedAt: new Date(),
    });

    res.status(201).send({ message: 'Item added to wishlist' });
};

// REMOVE item from wishlist
exports.removeItem = async (req, res) => {
    const { wishlistID, itemID } = req.params;
    const wishlist = await getWishlist(wishlistID);
    if (!wishlist) return res.status(404).send({ error: 'Wishlist not found' });

    const deleted = await db.WishlistItem.destroy({ where: { wishlistID, itemID } });
    if (!deleted) return res.status(404).send({ error: 'Item not found in wishlist' });

    res.status(204).send();
};

// DELETE wishlist by ID
exports.deleteByID = async (req, res) => {
    const { wishlistID } = req.params;
    const wishlist = await getWishlist(wishlistID);
    if (!wishlist) return res.status(404).send({ error: 'Wishlist not found' });

    // Remove all items first
    await db.WishlistItem.destroy({ where: { wishlistID } });

    await wishlist.destroy();

    res.status(204).send();
};

exports.updateWishlist = async (req, res) => {
    const { wishlistID } = req.params;
    const updates = req.body; // expected fields: Name, Description, etc.

    const wishlist = await getWishlist(wishlistID);
    if (!wishlist) return res.status(404).send({ error: 'Wishlist not found' });

    try {
        await wishlist.update(updates); // Sequelize updates fields automatically
        res.status(200).send({
            WishlistID: wishlist.WishlistID,
            ...updates
        });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};
