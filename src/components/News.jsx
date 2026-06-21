import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setArticles } from '../redux/Slice';

const NEWS_KEY = 'c7a3f9965cbb4a459a295e95a441b228';

export default function News() {
  const dispatch = useDispatch();
  const articles = useSelector(state => state.news.articles);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/top-headlines?country=us&pageSize=20&apiKey=${NEWS_KEY}`
        );

        const data = await res.json();

        dispatch(setArticles(data.articles || []));
      } catch (err) {
        console.log(err);
      }
    };

    fetchNews();
  }, [dispatch]);

  return (
    <section className="news-container">
      <h2>Latest News</h2>

      <div className="news-grid">
        {articles.slice(0, visibleCount).map((article, index) => (
          <div key={index} className="news-card">
            <img
              src={article.urlToImage}
              width="300"
              alt={article.title}
            />

            <h3>{article.title}</h3>

            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
            >
              Read More
            </a>
          </div>
        ))}
      </div>

      {visibleCount < articles.length && (
        <button onClick={() => setVisibleCount(prev => prev + 4)}>
          See More
        </button>
      )}
    </section>
  );
}