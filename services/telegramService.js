const axios = require('axios');

const BOT_TOKEN = 'ВАШ_ТОКЕН_БОТА';
const CHAT_ID = 'ВАШ_CHAT_ID';

exports.sendFeedback = async (name, message, rating) => {
  const text = `📩 Новая заявка!\nИмя: ${name}\nОценка сайта: ${rating}/5\nСообщение: ${message}`;
  
  if (BOT_TOKEN === 'ВАШ_ТОКЕН_БОТА') {
    console.log('[Telegram Mock]:', text);
    return true;
  }

  const url = `https://telegram.org{BOT_TOKEN}/sendMessage`;
  await axios.post(url, { chat_id: CHAT_ID, text });
  return true;
};
