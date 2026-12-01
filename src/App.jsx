import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Seo from './components/Seo';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Seo />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
