import AboutSection from '~/component/home/about-section/about-section';
import HeroSection from '~/component/home/hero-section/hero-section';
import ProjectsSection from '~/component/home/project-section/project-section';
import ServiceSection from '~/component/home/services-section/services-section';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <ServiceSection />
      <ProjectsSection />
      <AboutSection />
    </>
  );
};

export default HomePage;
