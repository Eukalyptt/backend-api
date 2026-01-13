require('dotenv').config();
const port = process.env.PORT || 8080;
const host = 'localhost';
const express = require('express');
const cors = require('cors');
const app = express();
const session = require('express-session');

const swaggerUi = require('swagger-ui-express');
const yamljs = require('yamljs');   

const swaggerDocument = yamljs.load('./docs/swagger.yaml');
//const swaggerDocument = require('./docs/swagger.json');

const { sync, sessionStore } = require("./db.js");

app.use(cors());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET || 'dev',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}))
sessionStore.sync();

require("./routes/csRoutes.js")(app);

// ära unusta et urli pead ise lisama praegu /docs, et dokumentatsioonile ligi saada 
app.listen(port, async () => {
    if (process.env.SYNC === 'true') {
        await sync();
    }
    console.log(`API on aadressil http://${host}:${port}/docs`);
})