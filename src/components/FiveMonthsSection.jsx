import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { HeartIcon, SparkleIcon } from './Icons';

function MilestoneCard({ item, index }) {
  const [ref, isVisible] = useReveal({ threshold: 0.16 });

  return (
    <li
      ref={ref}
      className={`timeline-item reveal${isVisible ? ' is-visible' : ''}`}
      style={{ '--reveal-delay': `${Math.min(index * 70, 280)}ms` }}
    >
      <span className="timeline-node" aria-hidden="true">
        <HeartIcon size={12} />
      </span>

      <article className="timeline-card">
        <div className="timeline-meta">
          <span className="timeline-month">{item.month}</span>
          <span className="timeline-roman" aria-hidden="true">
            {item.roman}
          </span>
        </div>
        <h3 className="timeline-title">{item.title}</h3>
        <p className="timeline-message">{item.message}</p>
        <p className="timeline-whisper">{item.whisper}</p>
      </article>
    </li>
  );
}

export default function FiveMonthsSection() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.2 });

  return (
    <section
      id="five-months"
      className="section"
      aria-labelledby="five-months-heading"
    >
      <div className="container">
        <header
          ref={headerRef}
          className={`section-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-ornament" aria-hidden="true">
            <SparkleIcon size={13} />
          </span>
          <h2 id="five-months-heading" className="section-title">
            {siteConfig.fiveMonths.sectionTitle}
          </h2>
          <p className="section-subtitle">{siteConfig.fiveMonths.sectionSubtitle}</p>
        </header>

        <ol className="timeline" style={{ listStyle: 'none', margin: 0 }}>
          {siteConfig.fiveMonths.milestones.map((item, index) => (
            <MilestoneCard key={item.month} item={item} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
