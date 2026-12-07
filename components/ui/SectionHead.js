import Reveal from './Reveal';
import styles from './SectionHead.module.css';

export default function SectionHead({
  eyebrow,
  title,
  desc,
  center = false,
  dark = false,
}) {
  return (
    <Reveal className={`${styles.head} ${center ? styles.center : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2
        className={`sectionTitle ${styles.title}`}
        style={dark ? { color: 'var(--ivory)' } : undefined}
      >
        {title}
      </h2>
      {desc && (
        <p
          className={`sectionDesc ${styles.desc}`}
          style={dark ? { color: 'rgba(247,244,238,0.7)' } : undefined}
        >
          {desc}
        </p>
      )}
    </Reveal>
  );
}
