const ItemController = require('../controllers/ItemController.js');
const ItemTypeController = require('../controllers/ItemTypeController.js');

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
}