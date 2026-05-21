const express = require ('express');
const cors = require ('cors');
require('dotenv').config();

const animaisRoutes = require ('./routes/animais.routes');

const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/animais', animaisRoutes);

app.use(errorMiddleware);

module.exports = app;

