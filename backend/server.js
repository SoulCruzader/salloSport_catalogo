const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const app = express();

app.get('/api/products', async (req, res) => {
    try {
        const file = path.join(__dirname, 'products.json');
        res.json(JSON.parse(await fs.readFile(file, 'utf8')));
    } catch {
        res.status(500).json({ error: 'No se pudo leer el catálogo' });
    }
});

app.listen(3001, () => console.log('API en http://localhost:3001'));