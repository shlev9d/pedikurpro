import { useEffect } from 'react';

const useScroll = ({ ref, index, activeNav, setActiveNav}) => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && activeNav !== index) {
          setActiveNav(index);
        }
      },
      { threshold: 0.8 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);
  return null;
};

export { useScroll };
