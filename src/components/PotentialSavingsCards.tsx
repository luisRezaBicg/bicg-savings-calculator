import React from 'react';

const PotentialSavingsCards: React.FC = () => {
  const cards = [
    {
      title: "Ahorro de costes",
      description: "Ahorro de >25% de los costes operativos vinculados al espacio, la tecnología y su uso. (Resultado anual en €).",
      color: "bg-[#1e1b8c]",
      iconSrc: "/icons/Recurso 1.svg"
    },
    {
      title: "Productividad",
      description: "Aumento del 2% de la productividad vinculada con la conectividad y la digitalización de la oficina. (Resultado en horas ganadas al año).",
      color: "bg-[#2f7fff]",
      iconSrc: "/icons/Recurso 2.svg"
    },
    {
      title: "Capacidad de crecimiento",
      description: "+20-30% de capacidad de crecimiento en la oficina actual, sin necesidad de alquilar o adquirir más espacio. (Resultado en nº de personas adicionales).",
      color: "bg-[#04bfbf]",
      iconSrc: "/icons/Recurso 3.svg"
    },
    {
      title: "Menos incidencias técnicas",
      description: "-50% de incidencias técnicas relacionadas con el uso de la infraestructura. (Resultado en horas liberadas/año).",
      color: "bg-[#98d934]",
      iconSrc: "/icons/Recurso 4.svg"
    },
    {
      title: "Sostenibilidad",
      description: "Potencial optimización de las emisiones de CO₂ en un 25%. (Resultado en kg/toneladas de CO₂ reducidas por año).",
      color: "bg-[#ff2f92]",
      iconSrc: "/icons/Recurso 5.svg"
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-slate-800">
          Potenciales ahorros y mejoras
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 mb-16">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className={`${card.color} rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2 text-white`}
            >
              <div className="text-center flex flex-col items-center">
                <img 
                  src={card.iconSrc} 
                  alt={`${card.title} icon`} 
                  className="w-12 h-12 mb-4 filter brightness-0 invert"
                />
                <h3 className="text-xl font-bold mb-3">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-90">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Important Considerations */}
        <div className="bg-white p-8 rounded-xl shadow-lg border-l-6 border-[#2F7EFF] hover:shadow-xl transition-all duration-200">
          <h4 className="font-bold text-slate-800 mb-4">ASPECTOS A TENER EN CUENTA:</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>• Los beneficios de ahorro están supeditados al ahorro de espacio.</li>
            <li>• En caso de que no se quiera liberar espacio, estos costes se verán afectados.</li>
            <li>• Es importante realizar un análisis de dinámicas de trabajo para centrar los esfuerzos en los ámbitos de mayor impacto.</li>
            <li>• Es necesario llevar a cabo un proceso de gestión del cambio y formación bien articulado para poder maximizar los potenciales beneficios de una implantación de este tipo.</li>
            <li>• Los cálculos se realizan teniendo en cuenta un teletrabajo promedio del 20%.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PotentialSavingsCards;