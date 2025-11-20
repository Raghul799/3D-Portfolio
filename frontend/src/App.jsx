import { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import PageTransition from './components/Layout/PageTransition';
import LoadingScreen from './components/Shared/LoadingScreen';
import HeroSection from './components/Hero/HeroSection';
import AboutSection from './components/About/AboutSection';
import SkillsSection from './components/Skills/SkillsSection';
import ProjectsSection from './components/Projects/ProjectsSection';
import CertificationsSection from './components/Certifications/CertificationsSection';
import ContactSection from './components/Contact/ContactSection';
import './index.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Add js-loaded class to body
    document.body.classList.add('js-loaded');
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <ThemeProvider>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {!isLoading && (
        <PageTransition>
          <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <Navbar />

            <main>
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <CertificationsSection />
              <ContactSection />
            </main>

            <Footer />
          </div>
        </PageTransition>
      )}
    </ThemeProvider>
  );
}

export default App;
