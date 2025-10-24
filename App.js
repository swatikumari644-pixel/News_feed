import React, { useState, useEffect } from 'react';
import NewsList from './components/NewsList';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('technology');

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://newsapi.org/v2/everything?q=${query}&apiKey=YOUR_API_KEY&pageSize=10`);
        const data = await res.json();
        setArticles(data.articles);
      } catch (err) {
        setError('Something went wrong');
      }
      setLoading(false);
    };
    fetchNews();
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-4">News Feed App</h1>
      <input
        type="text"
        placeholder="Search news..."
        className="mb-4 p-2 border rounded w-full"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && <NewsList articles={articles} />}
    </div>
  );
}

export default App;
