'use client';

import {
  Award,
  Bike,
  Bot,
  Camera,
  CheckCircle2,
  ChevronRight,
  Droplets,
  Flame,
  Leaf,
  Medal,
  Recycle,
  ShieldCheck,
  Trophy,
  Upload,
  Zap
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { mockMissions } from '../data/mockMissions';
import { leaderboard, mockUser } from '../data/mockUsers';
import { mockVerifyMission, type VerificationResult } from '../lib/verification';

type Mission = (typeof mockMissions)[number];

const categoryIcons: Record<string, typeof Leaf> = {
  plastic: Droplets,
  transport: Bike,
  waste: Recycle,
  energy: Zap,
  water: Droplets,
  nature: Leaf
};

export default function Home() {
  const [selectedMission, setSelectedMission] = useState<Mission>(mockMissions[0]);
  const [verification, setVerification] = useState<VerificationResult | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>(['m3']);

  const completedCount = completedIds.length;
  const sessionPoints = useMemo(() => {
    return mockMissions
      .filter((mission) => completedIds.includes(mission.id))
      .reduce((total, mission) => total + mission.points, 0);
  }, [completedIds]);

  const stats = {
    points: mockUser.points + sessionPoints,
    streak: mockUser.streak + (verification?.approved ? 1 : 0),
    missions: mockUser.completedMissions + completedCount,
    badges: verification?.approved ? [...mockUser.badges, 'Verified Proof'] : mockUser.badges
  };

  function completeMission(mission: Mission) {
    setSelectedMission(mission);
    const result = mockVerifyMission(mission.id, mission.points);
    setVerification(result);
    setCompletedIds((ids) => (ids.includes(mission.id) ? ids : [...ids, mission.id]));
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="EcoMission AI home">
          <span className="brand-mark">
            <Leaf size={22} />
          </span>
          EcoMission AI
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#dashboard">Dashboard</a>
          <a href="#leaderboard">Leaderboard</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div>
          <span className="eyebrow">
            <Leaf size={16} />
            Faculty eco mission pilot
          </span>
          <h1>Complete Missions. Save the Planet.</h1>
          <p className="hero-copy">
            EcoMission AI turns sustainable habits into daily challenges with proof review,
            reward loops, and measurable impact for one faculty pilot.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#dashboard">
              Start Today&apos;s Mission
              <ChevronRight size={18} />
            </a>
            <a className="button secondary" href="#leaderboard">View Leaderboard</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Students completing sustainability missions in a faculty pilot">
          <div className="phone-preview">
            <div className="preview-top">
              <div>
                <span className="tiny-label">Today&apos;s focus</span>
                <strong>Reusable bottle mission</strong>
              </div>
              <span className="chip yellow">
                <Flame size={14} />
                {stats.streak} day streak
              </span>
            </div>
            <div className="progress-track" aria-label="Daily mission progress">
              <span className="progress-fill" style={{ width: '72%' }} />
            </div>
            <div className="metric-row">
              <div className="metric-card card">
                <strong>{stats.points}</strong>
                <span>Eco Points</span>
              </div>
              <div className="metric-card card">
                <strong>{completedCount}/{mockMissions.length}</strong>
                <span>Today</span>
              </div>
              <div className="metric-card card">
                <strong>0.8kg</strong>
                <span>CO2e saved</span>
              </div>
              <div className="metric-card card">
                <strong>#2</strong>
                <span>Cohort rank</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="dashboard">
        <div className="section-heading">
          <div>
            <h2>Today&apos;s Mission Dashboard</h2>
            <p>Hi {mockUser.name}, start with one small faculty mission and get instant feedback.</p>
          </div>
          <span className="chip sky">
            <Trophy size={15} />
            {mockUser.faculty}
          </span>
        </div>
        <div className="grid dashboard-grid">
          <div className="grid dashboard-main">
            <div className="metric-row">
              <MetricCard label="Eco Points" value={stats.points.toLocaleString()} icon={Medal} />
              <MetricCard label="Daily Streak" value={`${stats.streak} days`} icon={Flame} />
              <MetricCard label="Completed" value={stats.missions.toString()} icon={CheckCircle2} />
              <MetricCard label="Badges" value={stats.badges.length.toString()} icon={Award} />
            </div>
            <div className="mission-toolbar">
              <div>
                <h3>Recommended missions</h3>
                <p>Simple actions for one faculty pilot with clear proof-review results for the demo.</p>
              </div>
              <span className="chip">
                <ShieldCheck size={15} />
                Proof check enabled
              </span>
            </div>
            <div className="grid mission-grid">
              {mockMissions.map((mission) => (
                <MissionCard
                  completed={completedIds.includes(mission.id)}
                  key={mission.id}
                  mission={mission}
                  onSelect={() => completeMission(mission)}
                />
              ))}
            </div>
            <div className="completion-panel">
              <div className="proof-box">
                <div>
                  <Upload size={18} /> Demo proof ready
                </div>
              </div>
              <article className="card verification-result">
                <div className="result-head">
                  <div>
                    <span className="eyebrow">
                      <ShieldCheck size={15} />
                      Proof Review
                    </span>
                    <h3>{verification ? 'Mission approved!' : `Ready to verify: ${selectedMission.title}`}</h3>
                  </div>
                  {verification ? <strong className="confidence">{verification.confidence}%</strong> : null}
                </div>
                <p>
                  {verification
                    ? verification.explanation
                    : 'Click a mission card to simulate proof upload, evidence detection, and reward calculation.'}
                </p>
                {verification ? (
                  <>
                    <ul className="evidence-list">
                      {verification.detectedEvidence.map((item) => (
                        <li className="chip" key={item}>
                          <CheckCircle2 size={14} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="completion-actions">
                      <span className="chip yellow">+{verification.pointsAwarded} Eco Points</span>
                      <span className="chip sky">Streak updated</span>
                    </div>
                  </>
                ) : null}
              </article>
            </div>
          </div>
          <aside className="grid">
            <article className="card coach-card">
              <span className="eyebrow">
                <Bot size={15} />
                Mission Tip
              </span>
              <h3>Plastic-free lunch is your best next move.</h3>
              <p>Your cohort moved up to rank #2. Complete one more mission to unlock the Faculty Changemaker badge.</p>
            </article>
            <article className="card">
              <h3>Badges</h3>
              <div className="badge-list">
                {stats.badges.map((badge) => (
                  <span className="chip" key={badge}>
                    <Award size={14} />
                    {badge}
                  </span>
                ))}
              </div>
            </article>
            <article className="card">
              <h3>Your quick impact</h3>
              <div className="quick-impact-card">
                <div className="quick-impact-hero">
                  <span className="icon-tile">
                    <Leaf size={20} />
                  </span>
                  <div>
                    <strong>{verification ? '1.0 kg' : '0.8 kg'}</strong>
                    <span>CO2e saved today</span>
                  </div>
                </div>
                <div className="quick-impact-grid">
                  <div>
                    <strong>{completedCount}</strong>
                    <span>Missions</span>
                  </div>
                  <div>
                    <strong>{verification ? '2' : '1'}</strong>
                    <span>Plastic avoided</span>
                  </div>
                  <div>
                    <strong>{stats.streak}</strong>
                    <span>Day streak</span>
                  </div>
                </div>
                <div>
                  <div className="quick-impact-progress-label">
                    <span>Faculty Changemaker</span>
                    <strong>{Math.min(100, Math.round((completedCount / 3) * 100))}%</strong>
                  </div>
                  <div className="progress-track" aria-label="Faculty Changemaker progress">
                    <span className="progress-fill" style={{ width: `${Math.min(100, Math.round((completedCount / 3) * 100))}%` }} />
                  </div>
                </div>
                <p>One more verified action makes today&apos;s impact visible on your leaderboard profile.</p>
              </div>
            </article>
          </aside>
        </div>
      </section>

      <section className="section" id="leaderboard">
        <div className="section-heading">
          <div>
            <h2>Eco Points Leaderboard</h2>
            <p>Top students in the faculty pilot ranked by Eco Points.</p>
          </div>
        </div>
        <article className="card compact-leaderboard">
          <div className="leaderboard-list">
            {leaderboard.map((item) => (
              <div className="leaderboard-item" key={item.rank}>
                <span className="rank">{item.rank}</span>
                <span className="avatar">{item.avatar}</span>
                <div>
                  <strong>{item.name}</strong>
                  <div className="tiny-label">{item.badge} • {item.missions} missions completed</div>
                </div>
                <div className="leaderboard-points">{item.points.toLocaleString()} Eco Points</div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <footer className="footer">
        EcoMission AI is a faculty-scale pilot MVP built for a fast, polished sustainability demo.
      </footer>
    </main>
  );
}

function MetricCard({
  label,
  value,
  icon: Icon
}: {
  label: string;
  value: string;
  icon: typeof Leaf;
}) {
  return (
    <article className="card metric-card">
      <span className="icon-tile">
        <Icon size={20} />
      </span>
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

function MissionCard({
  mission,
  completed,
  onSelect
}: {
  mission: Mission;
  completed: boolean;
  onSelect: () => void;
}) {
  const Icon = categoryIcons[mission.category] ?? Leaf;

  return (
    <article className={`card mission-card ${completed ? 'completed' : ''}`}>
      <span className="icon-tile">
        <Icon size={21} />
      </span>
      <h3>{mission.title}</h3>
      <p>{mission.description}</p>
      <div className="mission-meta">
        <span className="chip">{mission.category}</span>
        <span className="chip sky">{mission.difficulty}</span>
        <span className="chip yellow">{mission.points} pts</span>
      </div>
      <p className="tiny-label">{mission.estimatedImpact}</p>
      <button className="button primary" onClick={onSelect} type="button">
        {completed ? 'Verify again' : 'Use demo proof'}
        <Camera size={17} />
      </button>
    </article>
  );
}
