const express = require('express');
const cors = require('cors');

require ('dotenv').config();

const userRoutes = require('./routes/userRoutes');
const clientRoutes = require('./routes/clientRoutes');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', userRoutes);
app.use('/api/clients', clientRoutes);


const PORT = process.env.PORT || 5000;

app.listen (PORT, () => {
    console.log(`Serveur lancé sur le port ${PORT}`);
});

