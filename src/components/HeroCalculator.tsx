import React, { useState } from 'react';
import { Users, Calculator, Ruler } from 'lucide-react';

interface CalculatorResults {
  ahorroCostes: number;
  productividadHoras: number;
  capacidadCrecimiento: number;
  incidenciasHoras: number;
  sostenibilidadKg: number; 
  sostenibilidadTon: number | null;
}

interface HeroCalculatorProps {
  onCalculate: (results: CalculatorResults, metros: number, personas: number) => void;
  onExpertClick: () => void;
}

const HeroCalculator: React.FC<HeroCalculatorProps> = ({ onCalculate, onExpertClick }) => {
  const [metros, setMetros] = useState<string>('');
  const [personas, setPersonas] = useState<string>('');
  const [errors, setErrors] = useState<{metros?: string; personas?: string}>({});
  const [isCalculating, setIsCalculating] = useState(false);

  function calculateSavings(metros: number, personas: number) {
    const ahorroCostes = Math.round(metros * 300 * 0.25); // €
    const productividadHoras = Math.round(personas * 40 * 10) / 10; // h, redondeo a 1 decimal
    const capacidadCrecimiento = Math.max(0, Math.floor(metros / 8) - personas); // personas
    const incidenciasHoras = Math.round(personas * 0.5 * 49); // h
    const sostenibilidadKg = Math.round(metros * 21 * 0.25); // kg/año
    const sostenibilidadTon = sostenibilidadKg >= 1000 ? Number((sostenibilidadKg / 1000).toFixed(2)) : null;

    return {
      ahorroCostes,
      productividadHoras,
      capacidadCrecimiento,
      incidenciasHoras,
      sostenibilidadKg,
      sostenibilidadTon,
    };
  }


  const handleCalculate = async () => {
    const metrosNum = parseInt(metros);
    const personasNum = parseInt(personas);
    const newErrors: {metros?: string; personas?: string} = {};

    if (!metros || metrosNum < 1 || isNaN(metrosNum)) {
      newErrors.metros = 'Introduce un número válido';
    }
    
    if (!personas || personasNum < 1 || isNaN(personasNum)) {
      newErrors.personas = 'Introduce un número válido';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    } else {
      setErrors({});
    }

    setIsCalculating(true);
    
    // Loading state for 500ms
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const calculatedResults = calculateSavings(metrosNum, personasNum);
    
    setIsCalculating(false);

    // Analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'calc_success', {
        m2: metrosNum,
        people: personasNum,
        ahorro: calculatedResults.ahorroCostes,
        horas: calculatedResults.productividadHoras,
        capacidad: calculatedResults.capacidadCrecimiento,
        incidencias: calculatedResults.incidenciasHoras,
        co2kg: calculatedResults.sostenibilidadKg
      });
    }

    onCalculate(calculatedResults, metrosNum, personasNum);
  };

  const handleInputChange = (field: 'metros' | 'personas', value: string) => {
    if (field === 'metros') {
      setMetros(value);
      if (errors.metros) {
        setErrors(prev => ({...prev, metros: undefined}));
      }
    } else {
      setPersonas(value);
      if (errors.personas) {
        setErrors(prev => ({...prev, personas: undefined}));
      }
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-white">

      {/* Header Bar */}
      <div className="absolute top-0 left-0 w-full h-16 bg-slate-800 z-10"></div>

      {/* Logo */}
      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 z-20">
        <img 
          src="/BICG_Negativo (1).png" 
          alt="BICG Logo" 
          className="h-12 w-auto filter brightness-0 invert"
        />
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full mt-16 md:mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-slate-800 space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                  Las oficinas del presente,{' '}
                  <span className="text-[#2F7EFF]">preparadas para el futuro</span>
                </h1>
                
                <p className="text-lg md:text-xl mb-8 text-slate-600 leading-relaxed">
                  Calcula el ahorro potencial de tu oficina
                </p>
              </div>

              <div className="prose prose-lg text-slate-500 max-w-none">
                <p className="text-sm md:text-base leading-relaxed">
                  Adoptar un modelo de oficina basada en la actividad permite optimizar cada metro cuadrado disponible, 
                  incrementando la eficiencia y abriendo la puerta a importantes reducciones de costes y una gestión 
                  más inteligente de los recursos.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onExpertClick}
                  className="bg-transparent border-2 border-slate-800 text-slate-800 hover:bg-slate-800 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200"
                >
                  Hablar con un experto
                </button>
              </div>
            </div>

            {/* Right Calculator Card with Background Image */}
            <div className="relative mb-8 md:mb-0">
              {/* Background Image */}
              <div 
                className="absolute inset-0 rounded-2xl overflow-hidden opacity-20"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1600&q=80)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  zIndex: 1
                }}
              ></div>
              
              <div className="bg-white rounded-2xl shadow-2xl p-8 relative z-20 border border-gray-100">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                  Calcula tu ahorro potencial
                </h3>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">
                      Metros cuadrados
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                        <Ruler className="h-6 w-6 text-slate-400" />
                      </div>
                      <input
                        type="number"
                        min="1"
                        value={metros}
                        onChange={(e) => handleInputChange('metros', e.target.value)}
                        placeholder="1500"
                        className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                          errors.metros ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-[#2F7EFF]'
                        }`}
                      />
                    </div>
                    {errors.metros && <p className="text-red-500 text-sm mt-2">{errors.metros}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">
                      Número de personas
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                        <Users className="h-6 w-6 text-slate-400" />
                      </div>
                      <input
                        type="number"
                        min="1"
                        value={personas}
                        onChange={(e) => handleInputChange('personas', e.target.value)}
                        placeholder="200"
                        className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                          errors.personas ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-[#2F7EFF]'
                        }`}
                      />
                    </div>
                    {errors.personas && <p className="text-red-500 text-sm mt-2">{errors.personas}</p>}
                  </div>

                  <button
                    onClick={handleCalculate}
                    disabled={isCalculating}
                    aria-busy={isCalculating}
                    className="w-full bg-[#2F7EFF] hover:bg-[#1E6FFF] disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg transition-all duration-200 transform hover:-translate-y-1 hover:shadow-lg disabled:hover:transform-none flex items-center justify-center gap-3"
                  >
                    <Calculator className="h-6 w-6" />
                    {isCalculating ? 'Calculando...' : 'Calcular Ahorro'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCalculator;