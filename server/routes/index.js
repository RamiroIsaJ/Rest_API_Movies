const express = require('express')
const fs = require('fs');
const CONSTANTS = require('../constants')

const moviesData = require('../movies')
const actorsData = require('../actors')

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
    console.log('Movie data:', data);
    moviesData.textAssets.push(data);
    res.status(200).send('Movie received successfully!');
});

router.post(CONSTANTS.ENDPOINT.ACTORS, (req, res) => {
    const data = req.body; 
    console.log('Actor data:', data);
    actorsData.textAssets.push(data);
    res.status(200).send('Actor received successfully!');
});

router.get(CONSTANTS.ENDPOINT.MOVIESID, (req, res) => {
    const item = moviesData.textAssets.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).send('Item not found');
    res.json(item);
});

router.get(CONSTANTS.ENDPOINT.ACTORSID, (req, res) => {
    const item = actorsData.textAssets.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).send('Item not found');
    res.json(item);
});

router.put(CONSTANTS.ENDPOINT.MOVIESID, (req, res) => {
  const itemId = parseInt(req.params.id);
  const updatedItem = req.body;

  const index = moviesData.textAssets.findIndex(item => item.id === itemId);

  if (index === -1) {
    return res.status(404).json({ message: 'Movie not found' });
  }

  moviesData.textAssets[index] = { ...moviesData.textAssets[index], ...updatedItem};
  res.json(moviesData.textAssets[index]);
});

router.put(CONSTANTS.ENDPOINT.ACTORSID, (req, res) => {
  const itemId = parseInt(req.params.id);
  const updatedItem = req.body;

  const index = actorsData.textAssets.findIndex(item => item.id === itemId);

  if (index === -1) {
    return res.status(404).json({ message: 'Actor not found' });
  }

  actorsData.textAssets[index] = { ...actorsData.textAssets[index], ...updatedItem};
  res.json(actorsData.textAssets[index]);
});

router.delete(CONSTANTS.ENDPOINT.MOVIESID, async (req, res) => {
    try {
        const itemId = req.params.id;
        const result = await moviesData.textAssets.findByIdAndDelete(itemId); 

        if (!result) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.status(200).json({ message: "Movie deleted successfully" });
    } catch (error) {
        console.error("Error deleting item:", error);
        res.status(500).json({ message: "Server error" });
        }
});

router.delete(CONSTANTS.ENDPOINT.ACTORSID, async (req, res) => {
    try {
        const itemId = req.params.id;
        const result = await actorsData.textAssets.findByIdAndDelete(itemId); 

        if (!result) {
            return res.status(404).json({ message: "Actor not found" });
        }
        res.status(200).json({ message: "Actor deleted successfully" });
    } catch (error) {
        console.error("Error deleting item:", error);
        res.status(500).json({ message: "Server error" });
        }
});

router.delete(CONSTANTS.ENDPOINT.MOVIES, async (req, res) => {
  try {
    const result = await moviesData.textAssets.deleteMany({}); 
    res.status(200).send({ message: `${result.deletedCount} movies deleted successfully.` });
  } catch (error) {
    console.error('Error deleting items:', error);
    res.status(500).send({ message: 'Error deleting items.' });
  }
});

router.delete(CONSTANTS.ENDPOINT.ACTORS, async (req, res) => {
  try {
    const result = await actorsData.textAssets.deleteMany({}); 
    res.status(200).send({ message: `${result.deletedCount} actors deleted successfully.` });
  } catch (error) {
    console.error('Error deleting items:', error);
    res.status(500).send({ message: 'Error deleting items.' });
  }
});


module.exports = router