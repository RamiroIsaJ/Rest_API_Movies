    const fs = require('fs');

    function saveData(filePath, data) {
        fs.writeFile(filePath, JSON.stringify(data, null, 2), (err) => {
            if (err) {
                console.error('Error saving data:', err);
            } else {
                console.log('Data saved successfully!');
            }
        });
    }

    module.exports = { saveData };