require('dotenv').config();
const port = process.env.port || 8080;
const host = 'localhost';
const express = require('express');
const cors = require('cors');
const app = express();

const swaggerUi = require('swagger-ui-express');
const yamljs = require('yamljs');   

//const swaggerDocument = yamljs.load('./docs/swagger.yaml');
const swaggerDocument = require('./docs/swagger.json');

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.json());

app.listen(port, () => {
    console.log(`API on aadressil http://${host}:${port}`);
})