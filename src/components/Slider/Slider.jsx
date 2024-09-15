import Slider from 'react-slick';

import './styles.css';

const SliderElement = ({
  classNameContainer = '',
  className = '',
  items,
  withRadius,
  autoplaySpeed = 3000,
  children,
}) => {
  var settings = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: autoplaySpeed,
  };
  return (
    <div
      className={`slider-container ${classNameContainer}`}
      style={{ borderRadius: withRadius && '20px' }}
    >
      <Slider {...settings}>
        {children
          ? children
          : items.map((item) => (
              <img
                key={item}
                src={item}
                alt={item}
                className={`${className} image`}
              />
            ))}
      </Slider>
    </div>
  );
};

export { SliderElement as Slider };
