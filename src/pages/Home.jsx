import React from 'react';
import '../pages/home.css';
import { Icon } from '../components/Icons';

const cards = [
  { id: 1, title: 'Courses', icon: 'book', gradient: 'linear-gradient(135deg,#3a8cff,#8b5cf6)' },
  { id: 2, title: 'Live Classes', icon: 'play', gradient: 'linear-gradient(135deg,#ff5f6d,#ffc371)' },
  { id: 3, title: 'My Progress', icon: 'chart', gradient: 'linear-gradient(135deg,#7c3aed,#fb7185)' },
  { id: 4, title: 'E-books', icon: 'file', gradient: 'linear-gradient(135deg,#10b981,#06b6d4)' },
  { id: 5, title: 'PYQs', icon: 'question', gradient: 'linear-gradient(135deg,#facc15,#fb923c)' },
  { id: 6, title: 'Test Series', icon: 'clipboard', gradient: 'linear-gradient(135deg,#ff8fab,#8b5cf6)' },
  { id: 7, title: 'Free Courses', icon: 'gift', gradient: 'linear-gradient(135deg,#ff7a18,#ff4e50)' },
  { id: 8, title: 'Library', icon: 'shelf', gradient: 'linear-gradient(135deg,#3a8cff,#79c0ff)' },
  { id: 9, title: 'YouTube', icon: 'youtube', gradient: 'linear-gradient(135deg,#ff0000,#8b0000)' },
];

export default function Home() {
  return (
    <div className="learnx-root">
      <div className="topbar">
        <div className="left">
          <div className="hamburger" aria-hidden>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        <div className="center">
          <div className="logo">LearnX</div>
        </div>
        <div className="right">
          <div className="bell" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0 1 18 14.158V11a6 6 0 1 0-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5"/></svg>
          </div>
          <div className="avatar">A</div>
        </div>
      </div>

      <div className="bottom-divider" />

      <main className="main-container">
        <section className="welcome">
          <div className="welcome-text">
            <h1 className="title">Welcome to <span className="glow">LearnX</span></h1>
            <p className="subtitle">Your smart way to learn every day.</p>
            <p className="subtitle hindi">हर दिन स्मार्ट तरीके से सीखें।</p>
          </div>
          <div className="support-area">
            <button className="support-btn">Support</button>
          </div>
        </section>

        <section className="grid-section">
          <div className="grid">
            {cards.map((c) => (
              <article className="card" key={c.id} style={{ ['--card-grad']: c.gradient }}>
                <div className="card-icon">
                  <div className="icon-bg" />
                  <Icon name={c.icon} />
                </div>
                <div className="card-title">{c.title}</div>
                <div className="card-glow" />
              </article>
            ))}
          </div>

          <div className="feature-banner">
            <div className="sparkles"><Icon name="sparkles" /></div>
            <div className="banner-text">
              <div className="banner-title">LearnX AI Doubt Solver</div>
              <div className="banner-sub">Ask any doubt — get instant AI-based answers.</div>
            </div>
            <div className="banner-action">
              <button className="try-btn">Try Now</button>
            </div>
          </div>
        </section>
      </main>

      <nav className="bottom-nav">
        <div className="nav-inner">
          <div className="nav-item active">Home</div>
          <div className="nav-item">Feed</div>
          <div className="nav-item">Profile</div>
        </div>
      </nav>
    </div>
  );
}
