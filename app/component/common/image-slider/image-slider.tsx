import { useState, useRef } from 'react';
import classes from './image-slider.module.css';
import classNames from 'classnames';
import SliderControls from '../slider-controls/slider-controls';

type ImageGalleryProps = {
  images: string[];
  title?: string;
};

const ImageSlider = ({ images, title }: ImageGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isSingleImage = images.length <= 1;
  const trackRef = useRef<HTMLDivElement>(null);

  if (!images || images.length === 0) {
    return <p>Изображения отсутствуют.</p>;
  }

  function goToSlide(index: number) {
    if (trackRef.current) {
      const width = trackRef.current.clientWidth;
      const targetX = index * width;
      trackRef.current.scrollTo({ left: targetX, behavior: 'smooth' });
      setCurrentIndex(index);
    }
  }

  function handleNext() {
    let nextIndex;
    if (currentIndex === images.length - 1) {
      nextIndex = 0;
    } else {
      nextIndex = currentIndex + 1;
    }
    goToSlide(nextIndex);
  }
  function handlePrev() {
    let prevIndex;
    if (currentIndex === 0) {
      prevIndex = images.length - 1;
    } else {
      prevIndex = currentIndex - 1;
    }
    goToSlide(prevIndex);
  }

  function handleScroll() {
    if (trackRef.current) {
      const left = trackRef.current.scrollLeft;
      const width = trackRef.current.clientWidth;
      const currentSlide = Math.round(left / width);
      if (currentIndex !== currentSlide) {
        setCurrentIndex(currentSlide);
      }
    }
  }

  return (
    <div className={classes.preview_box}>
      <div className={classes.main_slide}>
        <div className={classes.track} ref={trackRef} onScroll={handleScroll}>
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={title ? `${title} — фото ${index + 1}` : `Фото ${index + 1}`}
            />
          ))}
        </div>
        <SliderControls
          onPrev={handlePrev}
          onNext={handleNext}
          isPrevDisabled={currentIndex === 0}
          isNextDisabled={currentIndex === images.length - 1}
          className={classes.image_slider_controls}
        />
      </div>

      {!isSingleImage && (
        <div className={classes.thumbnails_wrapper}>
          <div className={classes.thumbnails}>
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => goToSlide(index)}
                className={classNames(classes.thumb_btn, {
                  [classes.active]: index === currentIndex,
                })}>
                <img
                  src={image}
                  alt={title ? `${title} — фото ${index + 1}` : `Фото ${index + 1}`}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageSlider;
