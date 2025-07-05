        
    const express = require('express');
    const cors = require('cors');
    const app = express();
    const port = 5000; // Or any available port

    const indexRouter = require('./routes/index')

    app.use(cors()); // Enable CORS for all origins
    app.use(express.json()); // Enable JSON body parsing

    // routes 
    app.use('/', indexRouter)

    app.listen(port, () => {
        console.log(`API listening at http://localhost:${port}`);
    });