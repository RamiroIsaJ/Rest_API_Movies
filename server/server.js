        
    const express = require('express');
    const cors = require('cors');
    const app = express();
    const port = 5000;

    const indexRouter = require('./routes/index')

    app.use(cors());
    app.use(express.json());

    // routes 
    app.use('/', indexRouter)

    app.listen(port, () => {
        console.log(`API listening at http://localhost:${port}`);
    });