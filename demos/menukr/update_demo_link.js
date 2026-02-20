
const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname);

function processFiles() {
    fs.readdir(directoryPath, (err, files) => {
        if (err) {
            return console.log('Unable to scan directory: ' + err);
        }

        files.forEach((file) => {
            if (path.extname(file) === '.html') {
                const filePath = path.join(directoryPath, file);
                fs.readFile(filePath, 'utf8', (err, data) => {
                    if (err) {
                        return console.log(err);
                    }

                    // 1. Update the Button Text
                    let result = data.replace(/Visiter le restaurant démo/g, 'Visiter le site démo');

                    // 2. Update all href="demo.html" to href="#"
                    // We use a regex to be safe about quotes
                    result = result.replace(/href=["']demo\.html["']/g, 'href="#"');

                    if (result !== data) {
                        fs.writeFile(filePath, result, 'utf8', (err) => {
                            if (err) return console.log(err);
                            console.log(`Updated: ${file}`);
                        });
                    }
                });
            }
        });
    });
}

processFiles();
