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

db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.items = require('./models/Item.js')(sequelize, DataTypes);
db.itemTypes = require('./models/ItemType.js')(sequelize, DataTypes);
db.users = require('./models/User.js')(sequelize, DataTypes);

const sync = (async () => {
    await sessionStore.sync()
    await sequelize.sync({
        alter: true,
    });
    console.log("DB Synced");
})

module.exports = { db, sync, sessionStore };