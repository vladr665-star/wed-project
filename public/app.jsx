const { useState } = React;

function CustomStarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div style={{ margin: '10px 0' }}>
      <label style={{ display: 'block', marginBottom: '5px' }}>
        Оцените наш сайт (кастомный контрол): <strong>{value} из 5</strong>
      </label>
      <div style={{ display: 'flex', gap: '5px', cursor: 'pointer', fontSize: '24px' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            style={{ color: star <= (hovered || value) ? '#f5b301' : '#ccc' }}
          >
            ★
          </span>
        ))}
      </div>
    </div>
  );
}

function App() {
  const { news, gallery } = window.__INITIAL_DATA__;
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState('');

  const submitForm = async (e) => {
    e.preventDefault();
    setStatus('Отправка...');
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message, rating })
    });
    if (res.ok) {
      setStatus('Сообщение успешно отправлено!');
      setName('');
      setMessage('');
    } else {
      setStatus('Ошибка при отправке.');
    }
  };

  return (
    <div>
      <section id="gallery">
        <h2>Галерея</h2>
        <div className="gallery-grid">
          {gallery.map((item) => (
            <div key={item.id} className="card">
              <img src={item.url} alt={item.title} style={{ width: '100%' }} />
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="news">
        <h2>Новости</h2>
        {news.map((item) => (
          <article key={item.id} style={{ marginBottom: '15px' }}>
            <h3>{item.title} <small>({item.date})</small></h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section id="feedback">
        <h2>Обратная связь</h2>
        <form onSubmit={submitForm}>
          <input
            type="text"
            placeholder="Ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <textarea
            placeholder="Ваше сообщение"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <CustomStarRating value={rating} onChange={setRating} />
          <button type="submit">Отправить</button>
        </form>
        {status && <p><strong>{status}</strong></p>}
      </section>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('react-root'));
root.render(<App />);
