const express = require('express')

const CONSTANTS = require('../constants')

const moviesData = require('../movies')
const actorsData = require('../actors')
const saveData = require('./handler_save')


const router = express.Router()
// MasterDetail Page Endpoint
router.get(CONSTANTS.ENDPOINT.MOVIES, (req, res) => {
  res.json(moviesData.textAssets)
})

// Grid Page Endpoint
router.get(CONSTANTS.ENDPOINT.ACTORS, (req, res) => {
  res.json(actorsData.textAssets)
})


router.post(CONSTANTS.ENDPOINT.MOVIES, (req, res) => {
    const data = req.body; 
    console.log('Received data:', data);
    saveData('../movies.js', req.body)

        // Process the data (e.g., save to a database)

        // Send a response back to the client
        res.status(200).send('Data received successfully!');
    // const { id, name, year, sinop, img, home } = req.body;
    // if (id &&  name && year && sinop && img && home) {
        // saveData('../movies.js', req.body)
    //    res.status(201).json({ message: 'Movie created successfully', receivedId: id});
    // } else {
    //    res.status(400).json({ message: 'All fields are required' });
    //}
});

router.post(CONSTANTS.ENDPOINT.ACTORS, (req, res) => {
    const { id, name, year, sinop, img, home } = req.body;
    if (id &&  name && year && sinop && img && home) {
        saveData('../actors.js', req.body)
        res.status(201).json({ message: 'Actor created successfully', receivedId: id});
    } else {
        res.status(400).json({ message: 'All fields are required' });
    }
});


module.exports = router