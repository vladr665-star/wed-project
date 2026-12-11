const fs = require('fs');
const path = require('path');

const readData = (fileName) => {
  const filePath = path.join(__dirname, '../data', fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, ''));
};

const writeData = (fileName, data) => {
  const filePath = path.join(__dirname, '../data', fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
};

module.exports = {
  getNews: () => readData('news.json'),
  addNews: (item) => {
    const news = readData('news.json');
    news.push({ id: Date.now(), ...item });
    writeData('news.json', news);
  },
  deleteNews: (id) => {
    const news = readData('news.json').filter((item) => item.id !== Number(id));
    writeData('news.json', news);
  },
  getGallery: () => readData('gallery.json'),
  addPhoto: (item) => {
    const gallery = readData('gallery.json');
    gallery.push({ id: Date.now(), ...item });
    writeData('gallery.json', gallery);
  }
};