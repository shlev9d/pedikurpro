import { useRef } from 'react';

import { useScroll } from '../../hooks/useScroll';

import { Slider } from '../Slider/Slider';

import { pluses, problems, whyChooseUsImges } from '../../utils';

import plus from '../../assets/plus.svg';

import styles from './WhyChooseUsBlock.module.css';

const WhyChooseUsBlock = ({ activeNav, setActiveNav }) => {
  const articleRef = useRef(null);

  useScroll({ ref: articleRef, index: 1, activeNav, setActiveNav });

  return (
    <article className={styles.whyChooseUs} id='1'>
      <h2
        className={`
        ${styles.whyChooseUsTitle}
        ${activeNav === 1 ? styles.active : ''}
        `}
        ref={articleRef}
      >
        Почему выбирают нас?
      </h2>
      <div className={styles.carouselBlock}>
        <div className={styles.leftBlock}>
          <div className={styles.leftBlockContent}>
            <h3>Более 8 лет в сфере подологии</h3>
            <h4>
              Наши опытные профессионалы обладают глубокими знаниями и навыками,
              постоянно повышают квалификацию, обучаются у известных подологов
              с многолетней практикой.
              <br />
              <br />
              Если у вас грибковое поражение или любые другие повреждения
              ногтей, гипергидроз, гиперкератоз, появились трещины, мозоли,
              натоптыши, врастает или деформирован ноготь, появилась гематома
              или онихолиз, не беспокойтесь — мы знаем, как справиться с этими
              проблемами!
            </h4>
          </div>
        </div>
        <div className={styles.rightBlock}>
          <Slider
            className={styles.sliderImage}
            items={whyChooseUsImges}
            withRadius
            autoplaySpeed={4500}
          />
        </div>
      </div>
      <div className={styles.problemsBlock}>
        <ul className={styles.problemsList}>
          {problems.map((item) => (
            <div key={`${item[0]}${item[1]}`}>
              <li>
                <h3>{item[0]}</h3>
              </li>
              <li>
                <h3>{item[1]}</h3>
              </li>
            </div>
          ))}
        </ul>
      </div>
      <div className={styles.plusesBlock}>
        {pluses.map((item) => (
          <div className={styles.plusesBlockContainer} key={item}>
            <img src={plus} alt='plus' />
            <h3>{item}</h3>
          </div>
        ))}
      </div>
      <Slider
        autoplaySpeed={4500}
        classNameContainer={styles.plusesSliderMobile}
      >
        {pluses.map((item) => (
          <div className={styles.plusesBlockContainer} key={item}>
            <img src={plus} alt='plus' />
            <h3>{item}</h3>
          </div>
        ))}
      </Slider>
    </article>
  );
};

export { WhyChooseUsBlock };
