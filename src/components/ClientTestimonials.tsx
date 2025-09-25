import React from 'react';

const ClientTestimonials: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  const clients = [
    { name: "Daufood", logo: "/assets/Daufood.png" },
    { name: "Cuatrecasas", logo: "/assets/Cuatrecasas.png" },
    { name: "Continental", logo: "/assets/Continental.png" },
    { name: "Commerzbank", logo: "/assets/Commerzbank.png" },
    { name: "CEPSA", logo: "/assets/Cepsa.png" },
    { name: "Global Hitss", logo: "/assets/GlobalHitss.png" },
    { name: "HP", logo: "/assets/HP.png" },
    { name: "IBM", logo: "/assets/IBM.png" },
    { name: "Malakoff Humanis", logo: "/assets/MalakoffHumanis.png" },
    { name: "MANGO", logo: "/assets/Mango.png" },
    { name: "Mercedes-Benz", logo: "/assets/Mercedes.png" },
    { name: "Serveto", logo: "/assets/Serveto.png" },
    { name: "Santander", logo: "/assets/Santander.png" },
    { name: "Rodi Motor Services", logo: "/assets/RodiMotor.png" },
    { name: "Roche", logo: "/assets/Roche.png" },
    { name: "Repsol", logo: "/assets/Repsol.png" },
    { name: "Red Eléctrica de España", logo: "/assets/RedElectrica.png" },
    { name: "BMW", logo: "/assets/BMW.png" },
    { name: "Bankinter", logo: "/assets/Bankinter.png" },
    { name: "CaixaBank", logo: "/assets/CaixaBank.png" },
    { name: "Endesa", logo: "/assets/Endesa.png" },
    { name: "EY", logo: "/assets/EY.png" },
    { name: "Siemens", logo: "/assets/Siemens.png" },
    { name: "Orange", logo: "/assets/Orange.png" },
    { name: "Philips", logo: "/assets/Philips.png" }
  ];

  // Dividir clientes en dos grupos
  const firstHalf = clients.slice(0, Math.ceil(clients.length / 2));
  const secondHalf = clients.slice(Math.ceil(clients.length / 2));

  // Componente para cada carrusel
  const InfiniteCarousel: React.FC<{ 
    clients: typeof clients, 
    direction: 'left' | 'right',
    speed: number 
  }> = ({ clients, direction, speed }) => (
    <div className="relative overflow-hidden">
      <div 
        className={`flex items-center gap-12 ${
          direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right'
        }`}
        style={{
          width: `${clients.length * 200}px`,
          animationDuration: `${speed}s`,
        }}
      >
        {/* Primera copia de los logos */}
        {clients.map((client, index) => (
          <div 
            key={`first-${index}`}
            className="flex-shrink-0 w-40 h-20 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300"
          >
            <img 
              src={client.logo}
              alt={`${client.name} logo`}
              className="max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
        
        {/* Segunda copia para efecto infinito */}
        {clients.map((client, index) => (
          <div 
            key={`second-${index}`}
            className="flex-shrink-0 w-40 h-20 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300"
          >
            <img 
              src={client.logo}
              alt={`${client.name} logo`}
              className="max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Estilos para las animaciones */}
      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-${firstHalf.length * 200}px);
          }
        }
        
        @keyframes scroll-right {
          0% {
            transform: translateX(-${secondHalf.length * 200}px);
          }
          100% {
            transform: translateX(0);
          }
        }
        
        .animate-scroll-left {
          animation: scroll-left linear infinite;
        }
        
        .animate-scroll-right {
          animation: scroll-right linear infinite;
        }
      `}</style>

      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="w-full">
          {/* Título Principal */}
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#2F7EFF] px-6">
            Ellos ya lo han comprobado:
          </h2>

          {/* Primer Carrusel - Movimiento hacia la izquierda */}
          <div className="mb-8">
            <InfiniteCarousel 
              clients={firstHalf} 
              direction="left" 
              speed={30} 
            />
          </div>

          {/* Segundo Carrusel - Movimiento hacia la derecha */}
          <div className="mb-16">
            <InfiniteCarousel 
              clients={secondHalf} 
              direction="right" 
              speed={35} 
            />
          </div>

          {/* Call to Action */}
          <div className="text-center px-6">
            <h3 className="text-3xl md:text-4xl font-bold mb-8 text-slate-800">
              <span className="underline decoration-[#2F7EFF] decoration-4 underline-offset-4">
                Ahora
              </span>
              , compruébalo tú mismo
            </h3>
            
            <button
              onClick={onContactClick}
              className="bg-[#2F7EFF] hover:bg-[#1E6FFF] text-white px-12 py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:-translate-y-1 hover:shadow-xl"
            >
              Solicita una consulta
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ClientTestimonials;