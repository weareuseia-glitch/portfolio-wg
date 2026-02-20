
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

                    // 1. Reduce Max Width from 7xl to 6xl (Reduis les sections)
                    let result = data.replace(/max-w-7xl/g, 'max-w-6xl');

                    // 2. Increase Horizontal Padding (1cm ~ 40px = px-10)
                    // We keep px-6 on mobile (24px) for safety, and use md:px-10 for desktop
                    // or directly px-5 md:px-10 to be cleaner.
                    // The user said "1cm des deux cotés". 
                    // Let's replace 'px-6' which is the current standard with 'px-6 md:px-10'
                    // This ensures mobile isn't broken (1cm on phone is huge), but desktop gets the space.

                    result = result.replace(/px-6/g, 'px-6 md:px-10');

                    if (result !== data) {
                        fs.writeFile(filePath, result, 'utf8', (err) => {
                            if (err) return console.log(err);
                            console.log(`Updated layout for: ${file}`);
                        });
                    }
                });
            }
        });
    });
}

processFiles();
