import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X, FileText, BookOpen, Users, ListChecks } from 'lucide-react';
import { opportunitiesData } from '../../data/mockData';

const tools = [
  ['Review your resume', 'resume_analyzer', FileText],
  ['Practice aptitude and coding', 'training_hub', BookOpen],
  ['Try a mock interview', 'mock_interview', Users],
  ['Track applications', 'applications', ListChecks],
];

export function LandingPage({ onEnterStudentAuth, onEnterAdminAuth, onExploreDirectly }) {
  const [menu, setMenu] = useState(false);
  return (
    <div className="welcome" data-testid="landing-page" id="top" onKeyDown={event => {
      if (event.key === 'Escape') setMenu(false);
    }}>
      <header>
        <div className="wrap mast">
          <a href="#top" className="wordmark" onClick={() => setMenu(false)}>
            <img width="36" height="36" src="/favicon.svg" alt="" />Campus Pilot
          </a>
          <nav aria-label="Main navigation" id="home-nav" className={menu ? 'expanded' : ''} onClick={() => setMenu(false)}>
            <a href="#opportunities">Opportunities</a>
            <a href="#training">Preparation</a>
            <a href="#how-it-works">How it works</a>
            <button onClick={onEnterAdminAuth}>Admin login</button>
          </nav>
          <button className="action" onClick={onEnterStudentAuth}>Student login <ArrowUpRight size={17}/></button>
          <button className="nav-toggle" aria-label="Navigation menu" aria-expanded={menu} aria-controls="home-nav" onClick={() => setMenu(!menu)}>
            {menu ? <X/> : <Menu/>}
          </button>
        </div>
      </header>
      <main>
        <section className="wrap intro">
          <div>
            <h1>From campus<br/>to <em>career.</em></h1>
            <p>Find internships and placement drives, prepare for interviews, and track your applications.</p>
            <div className="intro-actions">
              <button className="action" onClick={() => onExploreDirectly('opportunities')}>Browse opportunities <ArrowRight size={18}/></button>
              <button className="text-link" onClick={() => onExploreDirectly('dashboard')}>Explore the workspace <ArrowUpRight size={16}/></button>
            </div>
          </div>
          <img src="/campus.svg" width="660" height="422" alt=""/>
        </section>
        <div className="board">
          <section className="wrap" id="opportunities">
            <div className="section-head">
              <h2>Featured opportunities</h2>
              <button className="text-link" onClick={() => onExploreDirectly('opportunities')}>View all <ArrowRight size={17}/></button>
            </div>
            <p className="detail">Sample listings · Open a role to check eligibility and skills.</p>
            {opportunitiesData.slice(0,3).map(role => (
              <button key={role.id} className="feature-row" onClick={() => onExploreDirectly('opportunities',role)}>
                <span className="monogram">{role.logoText}</span>
                <span><strong>{role.title}</strong><small>{role.organization}</small></span>
                <span>{role.type}</span><span>{role.location}</span>
                <span>{role.stipend}</span><ArrowUpRight size={19}/>
              </button>
            ))}
          </section>
        </div>
        <section className="wrap prep" id="training">
          <div id="how-it-works">
            <h2>Prepare for placements</h2>
            <p>Start with your profile and target role. Check which skills you need, practice for each round, and keep an eye on deadlines.</p>
            <button className="text-link" onClick={onEnterStudentAuth}>Get started <ArrowRight size={17}/></button>
          </div>
          <div>
            {tools.map(([label,screen,Icon]) => (
              <button key={screen} onClick={() => onExploreDirectly(screen)}><Icon size={20}/>{label}<ArrowUpRight size={17}/></button>
            ))}
          </div>
        </section>
      </main>
      <footer id="about"><div className="wrap">
        <strong>Campus Pilot</strong>
        <button onClick={onEnterStudentAuth}>Student portal</button>
        <button onClick={onEnterAdminAuth}>Admin login</button>
      </div></footer>
    </div>
  );
}
