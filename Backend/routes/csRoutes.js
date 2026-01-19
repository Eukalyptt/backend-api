const ItemController = require('../controllers/ItemController.js');
const ItemTypeController = require('../controllers/ItemTypeController.js');
const UserController = require('../controllers/UserController.js');
const SessionController = require('../controllers/SessionController.js');
const CommentsController = require('../controllers/CommentsController.js');
const WishlistController = require('../controllers/WishlistController.js');

module.exports = (app) => {
    app.route('/item')
        .get(ItemController.getAll)
        .post(ItemController.create);
    app.route('/item/:ItemID')
        .get(ItemController.getByID)
        .delete(ItemController.deleteByID)
        .put(ItemController.modifyByID);
    app.route('/item-type')
        .get(ItemTypeController.getAllItemTypes)
        .post(ItemTypeController.createItemType);
    app.route('/item-type/:typeID')
        .delete(ItemTypeController.deleteItemTypeByID)
        .put(ItemTypeController.modifyItemTypeByID);
    app.route('/users')
        .get(UserController.getAllUsers)
        .post(UserController.createUser);
    app.route('/users/:userID')
        .get(UserController.getUserByID)
        .delete(UserController.deleteByID)
        .put(UserController.modifyByID);
    app.route('/users/by-email/:Email')
        .get(UserController.getByEmail);
    app.route('/sessions')
        .post(SessionController.newSession);
    app.route('/sessions/logout')
        .post(SessionController.logout);
    app.route('/item/:itemID/comments')
        .get(CommentsController.getByItemID)
        .post(CommentsController.createForItem);
    app.route('/item/:itemID/comments/:commentID')
        .put(CommentsController.modifyByID)
        .delete(CommentsController.deleteByID);
        app.route('/users/:userID/wishlist')
        .post(WishlistController.createForUser)
        .get(WishlistController.getAllForUser);
    app.route('/users/:userID/wishlist/:wishlistID')
        .get(WishlistController.getByID)
        .delete(WishlistController.deleteByID)
        .put(WishlistController.updateWishlist);
    app.route('/users/:userID/wishlist/:wishlistID/items')
        .post(WishlistController.addItem);
    app.route('/users/:userID/wishlist/:wishlistID/items/:itemID')
        .delete(WishlistController.removeItem);
}