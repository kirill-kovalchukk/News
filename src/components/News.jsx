import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NEWS_KEY = 'c7a3f9965cbb4a459a295e95a441b228';

export default function News() {
  const [articles, setArticles] = useState([]);
  const location = useLocation();

  useEffect(() => {
    fetch(
      `https://newsapi.org/v2/top-headlines?country=us&pageSize=12&apiKey=${NEWS_KEY}`
    )
      .then(res => res.json())
      .then(data => {
        const fetchedArticles = data.articles || [];
        setArticles(fetchedArticles);
        localStorage.setItem('news_cache', JSON.stringify(fetchedArticles));
      })
      .catch(console.log);
  }, []);

  return (
    <div>
      <h1>News</h1>

      <div className="news-grid">
        {articles.map((article, index) => (
          <Link
            key={index}
            to={`/news/${index}`}
            state={{
              article,
              from: location.pathname + location.search,
            }}
            className="news-card"
          >
            {article.urlToImage && (
              <img
                src={article.urlToImage}
                width="300"
                alt={article.title}
              />
            )}
            <h3>{article.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}