import React, { useState } from 'react';
import HeroCalculator from './components/HeroCalculator';
import ClientTestimonials from './components/ClientTestimonials';
import CalculatorResults from './components/CalculatorResults';
import PotentialSavingsCards from './components/PotentialSavingsCards';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

interface CalculatorResults {
  ahorroCostes: number;
  productividadHoras: number;
  capacidadCrecimiento: number;
  incidenciasHoras: number;
  sostenibilidadKg: number;
  sostenibilidadTon: number | null;
}

function App() {
  const [calculatorResults, setCalculatorResults] = useState<CalculatorResults | null>(null);
  const [inputData, setInputData] = useState<{ metros: number; personas: number } | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleCalculate = (results: CalculatorResults, metros: number, personas: number) => {
    setCalculatorResults(results);
    setInputData({ metros, personas });
    setShowResults(true);

    // Scroll to results after a brief delay
    setTimeout(() => {
      const resultsSection = document.getElementById('calculator-results');
      resultsSection?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact-form');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };


  return (
    <div className="font-sans overflow-x-hidden">
      <HeroCalculator onCalculate={handleCalculate} onExpertClick={handleContactClick} />
      
      {showResults && calculatorResults && inputData && (
        <div id="calculator-results" className="fade-in-up">
          <CalculatorResults 
            results={calculatorResults}
            metros={inputData.metros}
            personas={inputData.personas}
            onContactClick={handleContactClick}
          />
        </div>
      )}
      
      <div className="fade-in-up">
        <PotentialSavingsCards />
      </div>
      
      <div id="contact-form" className="fade-in-up">
        <ContactForm 
          calculatorResults={calculatorResults || undefined}
          metros={inputData?.metros}
          personas={inputData?.personas}
          show={true}
        />
      </div>
      
      <div className="fade-in-up">
        <ClientTestimonials onContactClick={handleContactClick} />
      </div>
      
      <Footer />
    </div>
  );
}

export default App;