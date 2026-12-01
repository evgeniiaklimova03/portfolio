import { ArrowUpRight } from 'lucide-react';
import projects from '../data/projects';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Избранные <span>проекты</span></h2>
        <div className="projects__grid">
          {projects.map((p) => {
            const external = p.link.startsWith('http');
            return (
              <article key={p.id} className="card">
                <div className="card__img">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="card__body">
                  <h3 className="card__title">{p.title}</h3>
                  <p className="card__sub">{p.subtitle}</p>
                  <p className="card__desc">{p.description}</p>
                  <ul className="card__tags">
                    {p.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <a
                    href={p.link}
                    className="btn btn--sm"
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    Смотреть проект <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
