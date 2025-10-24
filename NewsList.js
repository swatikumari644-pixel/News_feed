import React from 'react';

function NewsList({ articles }) {
  if (!articles || articles.length === 0) return <p>No articles found.</p>;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <div key={index} className="bg-white p-4 rounded shadow">
          {article.urlToImage && <img src={article.urlToImage} alt="" className="mb-2 w-full h-48 object-cover rounded"/>}
          <h2 className="text-lg font-bold mb-1">{article.title}</h2>
          <p>{article.description || 'No description available.'}</p>
          <a href={article.url} target="_blank" rel="noreferrer" className="text-blue-500 mt-2 inline-block">Read more</a>
        </div>
      ))}
    </div>
  );
}

export default NewsList;
