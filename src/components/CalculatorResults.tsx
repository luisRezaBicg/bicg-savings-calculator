import React from 'react';

interface CalculatorResultsProps {
  results: {
    ahorroCostes: number;
    productividadHoras: number;
    capacidadCrecimiento: number;
    incidenciasHoras: number;
    sostenibilidadKg: number;
    sostenibilidadTon: number | null;
  };
  metros: number;
  personas: number;
  onContactClick: () => void;
}

const CalculatorResults: React.FC<CalculatorResultsProps> = ({ 
  results, 
  metros, 
  personas, 
  onContactClick 
}) => {
  const formatNumber = (num: number, type: 'money' | 'hours' | 'people' | 'kg' = 'people'): string => {
    // Formatear número con puntos como separador de miles
    const formatWithDots = (n: number): string => {
      return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };
    
    switch (type) {
      case 'money':
        return `${formatWithDots(num)} €`;
      case 'hours':
        return `${formatWithDots(Math.round(num))} horas`;
      case 'kg':
        return `${formatWithDots(num)} kg/año`;
      default:
        return formatWithDots(num);
    }
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-slate-100 rounded-2xl shadow-lg p-8 md:p-12 fade-in-up">
          
          {/* Título Principal con Icono */}
          <div className="flex items-center justify-center mb-12">
            <svg className="w-8 h-8 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800">
              Ahorro anual estimado
            </h3>
          </div>

          {/* Datos de Oficina */}
          <div className="bg-white rounded-lg p-6 text-center mb-8">
            <h4 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-4">DATOS DE TU OFICINA</h4>
            <div className="space-y-2">
              <p className="text-lg font-bold text-slate-800">
                Metros cuadrados: {formatNumber(metros)} m²
              </p>
              <p className="text-lg font-bold text-slate-800">
                Número de personas: {formatNumber(personas)}
              </p>
            </div>
          </div>

          {/* Ahorro Principal */}
          <div className="bg-white rounded-lg p-8 text-center mb-12">
            <h4 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-4">AHORRO ANUAL</h4>
            <div className="text-5xl md:text-6xl font-bold text-slate-800 mb-2">
              {formatNumber(results.ahorroCostes, 'money')}
            </div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Ahorro de costes operativos vinculados al espacio, la tecnología y su uso.
            </p>
          </div>

          {/* Beneficios Adicionales */}
          <div className="space-y-6 mb-12">
            <div className="flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h4 className="text-2xl font-bold text-slate-800">Beneficios Adicionales</h4>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-6 text-center">
                <h5 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-3">PRODUCTIVIDAD</h5>
                <div className="text-2xl font-bold text-[#2f7fff]">
                  {formatNumber(Math.round(results.productividadHoras))} h/año
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center">
                <h5 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-3">CRECIMIENTO</h5>
                <div className="text-2xl font-bold text-[#04bfbf]">
                  {results.capacidadCrecimiento > 0 
                    ? `+${formatNumber(results.capacidadCrecimiento)} personas` 
                    : '0 personas'
                  }
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center">
                <h5 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-3">MENOS INCIDENCIAS</h5>
                <div className="text-2xl font-bold text-[#98d934]">
                  {formatNumber(results.incidenciasHoras)} h/año
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center">
                <h5 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-3">CO₂ REDUCIDO</h5>
                <div className="text-2xl font-bold text-[#ff2f92]">
                  {formatNumber(results.sostenibilidadKg)} kg/año
                </div>
                {results.sostenibilidadTon && (
                  <div className="text-sm text-slate-600 mt-1">
                    (-{results.sostenibilidadTon} ton)
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Botón CTA */}
          <div className="text-center pt-8">
            <button
              onClick={onContactClick}
              className="bg-slate-800 hover:bg-slate-900 text-white px-12 py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:-translate-y-1 hover:shadow-xl"
            >
              Contáctanos para hacerlo posible
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CalculatorResults;