const GlovesController = require('../controllers/ItemController.js');

module.exports = (app) => {
    app.route('/item')
        .get(GlovesController.getAll)
        .post(GlovesController.create);
    app.route('/item/:ItemID')
        .get(GlovesController.getByID)
        .delete(GlovesController.deleteByID)
        .put(GlovesController.modifyByID);
}