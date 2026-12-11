const express = require('express');
const basicAuth = require('express-basic-auth');
const controller = require('./controllers/mainController');

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const authMiddleware = basicAuth({
  users: { 'admin': '123' },
  challenge: true
});

app.get('/', controller.renderHome);
app.post('/api/feedback', controller.handleFeedback);

app.get('/admin', authMiddleware, controller.renderAdmin);
app.post('/admin/news', authMiddleware, controller.createNews);
app.post('/admin/gallery', authMiddleware, controller.createPhoto);
app.post('/admin/news/delete', authMiddleware, controller.removeNews);

app.listen(3000, () => console.log('Сервер запущен: http://localhost:3000'));
