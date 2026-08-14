import { useState } from 'react';
import classes from './image-slider.module.css';
import classNames from 'classnames';

type ImageGalleryProps = {
  images: string[];
  title?: string;
};

const ImageSlider = ({ images, title }: ImageGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isSingleImage = images.length <= 1;

  if (!images || images.length === 0) {
    return <p>Изображения отсутствуют.</p>;
  }

  function handleNext() {
    if (currentIndex === images.length - 1) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }
  function handlePrev() {
    if (currentIndex === 0) {
      setCurrentIndex(images.length - 1);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  }

  return (
    <div className={classes.preview_box}>
      <div className={classes.main_slide}>
        <div className={classes.track} style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={title ? `${title} — фото ${index + 1}` : `Фото ${index + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          className={classes.nav_btn}
          onClick={handlePrev}
          disabled={isSingleImage}
          aria-label="Предыдущий слайд">
          ‹
        </button>

        <button
          type="button"
          className={classes.nav_btn}
          onClick={handleNext}
          disabled={isSingleImage}
          aria-label="Следующий слайд">
          ›
        </button>
      </div>

      {!isSingleImage && (
        <div className={classes.thumbnails_wrapper}>
          <div className={classes.thumbnails}>
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setCurrentIndex(index)}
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
