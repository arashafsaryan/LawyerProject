import Reveal from '@/components/ui/Reveal';
import StatsBar from '@/components/ui/StatsBar';
import { stats } from '@/lib/data/home';
import styles from './StatsSection.module.css';

export default function StatsSection() {
  const visibleStats = stats.filter((item) => item.isPlaceholder !== true);

  if (visibleStats.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal>
          <StatsBar items={visibleStats} />
        </Reveal>
      </div>
    </section>
  );
}
