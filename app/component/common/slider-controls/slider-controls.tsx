import classes from './slider-controls.module.css';

type SliderControlsProps = {
  onPrev: () => void;
  onNext: () => void;
  isPrevDisabled?: boolean;
  isNextDisabled?: boolean;
  className?: string;
};

const SliderControls = ({
  onPrev,
  onNext,
  isPrevDisabled = false,
  isNextDisabled = false,
  className = '',
}: SliderControlsProps) => {
  return (
    <div className={`${classes.controls} ${className}`.trim()}>
      <button
        type="button"
        className={classes.button}
        onClick={onPrev}
        disabled={isPrevDisabled}
        aria-label="Предыдущий слайд">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <button
        type="button"
        className={classes.button}
        onClick={onNext}
        disabled={isNextDisabled}
        aria-label="Следующий слайд">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
};

export default SliderControls;
