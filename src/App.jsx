import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ConsultationForm from './components/ConsultationForm';
import WhyUs from './components/WhyUs';
import PromiseLetter from './components/PromiseLetter';
import Qualifications from './components/Qualifications';
import Process from './components/Process';
import SuccessCases from './components/SuccessCases';
import PromisesGrid from './components/PromisesGrid';
import Footer from './components/Footer';
import FloatingBanner from './components/FloatingBanner';

function App() {
  return (
    <div className="font-sans antialiased bg-white text-text-dark">
      <Header />
      <main>
        <Hero />
        <ConsultationForm />
        <WhyUs />
        <PromiseLetter />
        <Qualifications />
        <Process />
        <SuccessCases />
        <PromisesGrid />
      </main>
      <Footer />
      <FloatingBanner />
    </div>
  );
}

export default App;
