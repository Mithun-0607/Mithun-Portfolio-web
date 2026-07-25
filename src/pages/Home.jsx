import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

function Home() {
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [projectResponse, certificateResponse, profileResponse] = await Promise.all([
          axios.get('/api/projects'),
          axios.get('/api/certificates'),
          axios.get('/api/profile'),
        ]);

        setProjects(projectResponse.data || []);
        setCertificates(certificateResponse.data || []);
        setProfile(profileResponse.data || null);
      } catch (error) {
        console.error('Content loading error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="pt-28">
        <Hero profile={profile} />
        <About />
        <Skills />
        <Projects projects={projects} loading={loading} />
        <Certificates certificates={certificates} loading={loading} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default Home;