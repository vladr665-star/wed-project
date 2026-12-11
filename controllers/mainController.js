const repo = require('../repositories/dataRepo');
const telegramService = require('../services/telegramService');

exports.renderHome = (req, res) => {
  res.render('index', {
    isAdmin: false,
    news: repo.getNews(),
    gallery: repo.getGallery()
  });
};

exports.renderAdmin = (req, res) => {
  res.render('index', {
    isAdmin: true,
    news: repo.getNews(),
    gallery: repo.getGallery()
  });
};

exports.createNews = (req, res) => {
  repo.addNews({ title: req.body.title, text: req.body.text, date: new Date().toISOString().split('T')[0] });
  res.redirect('/admin');
};

exports.createPhoto = (req, res) => {
  repo.addPhoto({ title: req.body.title, url: req.body.url });
  res.redirect('/admin');
};

exports.handleFeedback = async (req, res) => {
  try {
    const { name, message, rating } = req.body;
    await telegramService.sendFeedback(name, message, rating);
    res.json({ status: 'ok' });
  } catch (e) {
    res.status(500).json({ status: 'error' });
  }
};

exports.removeNews = (req, res) => {
  repo.deleteNews(req.body.id);
  res.redirect('/admin');
};