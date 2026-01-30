const { Sequelize, DataTypes } = require('sequelize');
const session = require('express-session');
const SequelizeStore = require('connect-session-sequelize')(session.Store);

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USERNAME,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOSTNAME,
        port: Number(process.env.DB_PORT) || 3306,
        dialect: 'mariadb',
        logging: console.log,
    }    
)

async() => {
    try {
        await sequelize.authenticate();
        console.log("Connected successfully to DB");
    } catch (error) {
        console.error("Unable to connect to DB: " + error);
    }
}

const sessionStore = new SequelizeStore({
    db: sequelize,
    tableName: 'Sessions',
})

const db = {};

db.sequelize = sequelize;
db.items = require('./models/Item.js')(sequelize, DataTypes);
db.itemTypes = require('./models/ItemType.js')(sequelize, DataTypes);
db.users = require('./models/User.js')(sequelize, DataTypes);
db.comments = require('./models/Comment.js')(sequelize, DataTypes);
db.wishlists = require('./models/Wishlist.js')(sequelize, DataTypes);
db.wishlistItems = require('./models/WishlistItem.js')(sequelize, DataTypes);


// associations
db.comments.belongsTo(db.items, { foreignKey: 'ItemID'});
db.items.hasMany(db.comments, { foreignKey: 'ItemID'});
db.comments.belongsTo(db.users, { foreignKey: 'userID'});
db.users.hasMany(db.comments, { foreignKey: 'userID'});
db.items.belongsTo(db.itemTypes, { foreignKey: 'ItemType', targetKey: 'ItemType', as: 'itemType'});
db.itemTypes.hasMany(db.items, { foreignKey: 'ItemType', sourceKey: 'ItemType', as: 'items'});
db.users.hasOne(db.wishlists, { foreignKey: "userID" });
db.wishlists.belongsTo(db.users, { foreignKey: "userID" });
db.wishlists.hasMany(db.wishlistItems, { foreignKey: "wishlistID", onDelete: "CASCADE" });
db.wishlistItems.belongsTo(db.wishlists, { foreignKey: "wishlistID" });
db.items.hasMany(db.wishlistItems, { foreignKey: "itemID" });
db.wishlistItems.belongsTo(db.items, { foreignKey: "itemID" });


const sync = (async () => {
    await sessionStore.sync()
    await sequelize.sync({
        alter: true,
    });
    console.log("DB Synced");
})

module.exports = { db, sync, sessionStore };