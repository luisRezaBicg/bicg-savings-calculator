import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="flex items-center gap-8">
            <img 
              src="/BICG_Negativo (1).png" 
              alt="BICG Logo" 
              className="h-16 w-auto"
            />
            <div className="text-left">
              <p className="text-slate-300 text-sm">Oficinas del futuro</p>
            </div>
          </div>
          
          <a 
            href="https://bicg.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#2F7EFF] hover:bg-[#1E6FFF] text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-lg"
          >
            Conoce más sobre Bicg
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;