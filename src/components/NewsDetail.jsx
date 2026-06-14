import { useParams, useLocation, Link, NavLink, Outlet } from 'react-router-dom';

export default function NewsDetail() {
    const { id } = useParams();
    const location = useLocation();

    let article = location.state?.article;

    if (!article) {
        const cached = localStorage.getItem('news_cache');
        if (cached) {
            const articles = JSON.parse(cached);
            article = articles[id]; 
        }
    }

    if (!article) {
        return <h2>News not found</h2>;
    }

    const back = location.state?.from || '/news';

    return (
        <div>
            <Link to={back}>
                ← Back
            </Link>

            <h1>{article.title}</h1>

            {article.urlToImage && (
                <img
                    src={article.urlToImage}
                    width="500"
                    alt={article.title}
                />
            )}

            <p>{article.description}</p>

            <a
                href={article.url}
                target="_blank"
                rel="noreferrer"
            >
                Read full article
            </a>

            <div style={{ marginTop: '20px' }}>
                <NavLink to="comments">
                    Comments
                </NavLink>
            </div>

            <Outlet />
        </div>
    );
}