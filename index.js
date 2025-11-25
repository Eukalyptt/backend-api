require('dotenv').config();
const port = process.env.port || 8080;
const host = 'localhost';
const express = require('express');
const cors = require('cors');
const app = express();

const swaggerUi = require('swagger-ui-express');
const yamljs = require('yamljs');   

const swaggerDocument = yamljs.load('./docs/swagger.yaml');
//const swaggerDocument = require('./docs/swagger.json');

// test

app.get('/gloves', (req, res) => {
    res.send([
        "Pandora Gloves",
        "Hand Wraps",
        "Hydra Gloves",
        "Sport Gloves",
    ])
})

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.json());

// ära unusta et urli pead ise lisama praegu /docs, et dokumentatsioonile ligi saada 
app.listen(port, () => {
    console.log(`API on aadressil http://${host}:${port}`);
})