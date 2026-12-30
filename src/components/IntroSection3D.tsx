import { useEffect, useRef, useState } from 'react';
import type { PortfolioProfile, ThemePalette } from '../data/kineticData';

interface Props { profile: PortfolioProfile; theme: ThemePalette; onOpenEditProfile: () => void }

export function IntroSection3D({ profile }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio > 0.4), { threshold: [0, 0.4, 0.6] });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className={seen ? 'about in' : 'about'}>
      <div className="about-card">
        <h2>About me</h2>
        <p>{profile.introLead}</p>
        <p>{profile.introBody}</p>
      </div>
      <div className="stage">
        <i className="beam" />
        {Array.from({ length: 18 }, (_, n) => (
          <i key={n} className="dust" style={{ left: `${(n * 37) % 100}%`, animationDelay: `-${(n * 0.9) % 9}s` }} />
        ))}
        <div className="drop">
          <div className="hang">
            <figure>
              <img src={profile.photoUrl} alt={profile.name} />
              <figcaption>{profile.name}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
