const fs = require('fs');
const path = require('path');

const files = [
  'the-little-mermaid.jpeg',
  '65.jpg',
  'the-black-demon.jpg',
  'the-tank.jpeg',
  'the-covenant.jpg'
];

const directory = path.join(__dirname, 'movies');

files.forEach(file => {
  const filePath = path.join(directory, file);
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      console.log(`${file} does not exist.`);
    } else {
      console.log(`${file} exists.`);
    }
  });
});