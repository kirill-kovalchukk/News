import { Routes, Route, Navigate } from 'react-router-dom';
import News from './components/News';
import NewsDetail from './components/NewsDetail';
import Comments from './components/Comments';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/news" replace />} />

      <Route path="/news" element={<News />} />
      <Route path="/news/:id" element={<NewsDetail />}>
        <Route path="comments" element={<Comments />} />
      </Route>
    </Routes>
  );
}