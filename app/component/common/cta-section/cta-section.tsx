import { Link } from 'react-router';

import classes from './cta-section.module.css';
import Container from '../container/container';

type CtaSectionProps = {
  title: string;
  description?: string;
  ctaCopy: string;
  ctaUrl: string;
};

const CtaSection = ({ title, description, ctaCopy, ctaUrl }: CtaSectionProps) => {
  return (
    <section className={classes.section}>
      <Container className={classes.container}>
        <div className={classes.text_block}>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        <Link to={ctaUrl} className={classes.cta_btn}>
          {ctaCopy}
          <span className={classes.arrow}>↗</span>
        </Link>
      </Container>
    </section>
  );
};

export default CtaSection;
