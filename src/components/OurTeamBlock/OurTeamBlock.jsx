import { useEffect, useRef, useState } from 'react';

import { useScroll } from '../../hooks/useScroll';

import { Button } from '../Button/Button';
import { MasterCard } from '../MasterCard/MasterCard';

import { masters } from '../../utils';

import styles from './OurTeamBlock.module.css';

const OurTeamBlock = ({ activeNav, setActiveNav }) => {
  const [showAllMasters, setShowAllMasters] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const articleRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 720);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useScroll({ ref: articleRef, index: 3, activeNav, setActiveNav });

  return (
    <article className={styles.ourTeamBlock} id='3' >
      <h2
        className={`
        ${styles.ourTeamBlockTitle}
        ${activeNav === 3 && styles.active}
        `}
        ref={articleRef}
      >
        Наша команда
      </h2>
      <div className={styles.teamBlock}>
        {masters
          .slice(0, isMobile && !showAllMasters ? 2 : masters.length)
          .map((master) => (
            <MasterCard key={master.name} {...master} />
          ))}
      </div>
      {!showAllMasters && isMobile && (
        <Button
          primary
          className={styles.button}
          onClick={async () => {
            setShowAllMasters(true);
          }}
        >
          Все специалисты
        </Button>
      )}
    </article>
  );
};

export { OurTeamBlock };
