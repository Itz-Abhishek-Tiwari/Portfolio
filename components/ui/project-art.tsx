import type { Content } from '@/lib/content';
import { Layers, FileText, Check, ArrowUpRight } from 'lucide-react';
type Project = Content['projects'][number];
export function ProjectArt({ project: p }: { project: Project }) {
  if (p.id === 'zsyio-suite' || p.id === 'resume-studio') {
    const suite = p.id === 'zsyio-suite';
    const items = suite
      ? [
          ['Flow & Canvas', 'Projects and shared knowledge'],
          ['People & Console', 'Your team, connected'],
          ['Pulse & Recruit', 'Sales and hiring pipelines']
        ]
      : [
          ['Resume editor', 'Write with a live preview'],
          ['Job match', 'Tailor to your next role'],
          ['Applications', 'Keep every follow-up in view']
        ];
    return (
      <div className={`product-cover ${suite ? 'property-cover' : 'task-cover'}`}>
        <span className="product-caption">INTERFACE STUDY / CONCEPTUAL</span>
        <div className="cover-note">
          <span>{p.title}</span>
          <p>
            {suite ? 'One workspace.' : 'Your next role.'}
            <br />
            {suite ? 'Six connected apps.' : 'A clearer story.'}
          </p>
          <small>{suite ? 'PROJECTS / PEOPLE / PIPELINES' : 'WRITE / MATCH / APPLY'}</small>
        </div>
        <div className="product-device">
          <div className="device-bar" />
          <div className="device-header">
            <span>{suite ? 'Your workspace' : 'Your resume studio'}</span>
            {suite ? <Layers size={16} /> : <FileText size={16} />}
          </div>
          <div className="device-day">{suite ? 'Everything, together' : 'Make your experience count'}</div>
          {items.map(([title, description]) => (
            <div className="device-task" key={title}>
              <span className="task-indicator">
                <Check size={12} />
              </span>
              <div>
                <b>{title}</b>
                <span>{description}</span>
              </div>
            </div>
          ))}
          <div className="device-schedule">
            <span>{suite ? 'PLAN' : 'WRITE'}</span>
            <i />
            <span>{suite ? 'COLLABORATE' : 'MATCH'}</span>
            <i />
            <span>{suite ? 'DELIVER' : 'APPLY'}</span>
          </div>
          <div className="device-footer">
            <span>{suite ? 'Workspace' : 'Resumes'}</span>
            <span>{suite ? 'Team' : 'Applications'}</span>
            <span>Settings</span>
          </div>
        </div>
      </div>
    );
  }
  if (p.id === 'nami')
    return (
      <div className="product-cover desktop-cover">
        <span className="product-caption">ACTUAL REPOSITORY SCREENSHOT</span>
        <img src="/assets/nami-desktop.png" alt="NamiConfig Linux desktop" loading="lazy" />
        <span className="desktop-cover-name">
          NamiConfig <ArrowUpRight size={23} />
        </span>
      </div>
    );
  return (
    <div className="product-cover custom-cover">
      <span className="product-caption">{p.category} / PROJECT</span>
      <ArrowUpRight size={90} />
      <span className="custom-cover-name">{p.title}</span>
    </div>
  );
}
