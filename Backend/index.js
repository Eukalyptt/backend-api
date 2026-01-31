require('dotenv').config();
const port = process.env.PORT || 8080;
const host = process.env.HOST || 'localhost';
const express = require('express');
const cors = require('cors');
const allowedOrigins = new Set([
  "http://localhost:8081",
  "http://127.0.0.1:8081",
]);
const app = express();
const session = require('express-session');

const swaggerUi = require('swagger-ui-express');
const yamljs = require('yamljs');

const swaggerDocument = yamljs.load('./docs/swagger.yaml');
//const swaggerDocument = require('./docs/swagger.json');

const { sync, sessionStore } = require("./db.js");

const corsOptions = {
  origin(origin, cb) {
    if (!origin) return cb(null, true);
    return cb(null, allowedOrigins.has(origin));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));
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
}));

require("./routes/csRoutes.js")(app);

app.listen(port, async () => {
  await sessionStore.sync();

  if (process.env.SYNC === 'true') {
    await sync();
  }

  console.log(`API on aadressil http://${host}:${port}/docs`);
});
