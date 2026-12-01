import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import projects from '../data/projects';

const SITE = 'https://evgeniiaklimova03.github.io/portfolio';
const IMAGE = `${SITE}/preview.jpg`;

const HOME = {
  title: 'Анастасия — веб-разработчик | Портфолио',
  description: 'Превращаю идеи в работающие сайты. 3 года опыта, 50+ задач. Смотрите мои проекты и заказывайте сайт.',
};

function getMeta(pathname) {
  const match = pathname.match(/^\/project\/([^/]+)\/?$/);
  if (match) {
    const p = projects.find((x) => x.id === match[1]);
    if (p) return { title: `${p.title} — Анастасия`, description: p.description, image: p.image };
  }
  return HOME;
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, image = IMAGE } = getMeta(pathname);
    const url = `${SITE}${pathname === '/' ? '/' : pathname}`;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', 'website');
  }, [pathname]);

  return null;
}
