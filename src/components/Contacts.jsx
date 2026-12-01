import { Send, Phone } from 'lucide-react';
import './Contacts.css';

export default function Contacts() {
  return (
    <section id="contacts" className="contacts">
      <div className="container">
        <h2 className="section-title">Давайте работать <span>вместе</span></h2>
        <p className="contacts__text">
          Открыта для новых проектов и сотрудничества. Напишите мне, и мы обсудим вашу идею.
        </p>
        <div className="contacts__links">
          <a href="https://t.me/nstizhkun" target="_blank" rel="noopener noreferrer" className="btn">
            <Send size={20} /> Telegram: @nstizhkun
          </a>
          <a href="tel:+79934774098" className="btn">
            <Phone size={20} /> +7 (993) 477-40-98
          </a>
        </div>
      </div>
    </section>
  );
}
