import { ArrowRight } from 'lucide-react';
import Projects from '../components/Projects';
import Contacts from '../components/Contacts';
import './Home.css';

const stats = [
  { value: '3+', label: 'года опыта' },
  { value: '50+', label: 'задач' },
  { value: '100%', label: 'вовлечённость' },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__photo">
            <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="Анастасия" />
          </div>
          <div className="hero__text">
            <p className="hero__hi">Привет, я</p>
            <h1 className="hero__name">АНАСТАСИЯ</h1>
            <p className="hero__role">Веб-разработчик</p>
            <p className="hero__desc">Превращаю идеи в работающие сайты. 3 года опыта, 50+ задач.</p>
            <a href="#projects" className="btn">Смотреть работы <ArrowRight size={18} /></a>
          </div>
          <ul className="hero__stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Projects />
      <Contacts />
    </main>
  );
}
