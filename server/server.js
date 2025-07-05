    const express = require('express');
    const cors = require('cors');
    const app = express();
    const port = 5000; // Or any available port

    app.use(cors()); // Enable CORS for all origins
    app.use(express.json()); // Enable JSON body parsing

    let data = [
        { id: 1, name: 'Item 1', description: 'This is item 1' },
        { id: 2, name: 'Item 2', description: 'This is item 2' },
    ];

    // GET all items
    app.get('/api/items', (req, res) => {
        res.json(data);
    });

    // GET item by ID
    app.get('/api/items/:id', (req, res) => {
        const item = data.find(i => i.id === parseInt(req.params.id));
        if (!item) return res.status(404).send('Item not found');
        res.json(item);
    });

    // POST new item
    app.post('/api/items', (req, res) => {
        const newItem = {
            id: data.length + 1,
            name: req.body.name,
            description: req.body.description,
        };
        data.push(newItem);
        res.status(201).json(newItem);
    });

    app.listen(port, () => {
        console.log(`API listening at http://localhost:${port}`);
    });