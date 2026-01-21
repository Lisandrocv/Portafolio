
import React from 'react';

export const FloatingWhatsApp: React.FC = () => {
  const phoneNumber = "56941819856";
  const message = encodeURIComponent("Hola Lisandro, vi tu CV web y me gustaría conversar sobre una oportunidad.");
  const url = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <div className="absolute -top-12 right-0 bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl whitespace-nowrap pointer-events-none">
        ¡Hablemos por WhatsApp!
      </div>
      <a 
        href={url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-3xl shadow-2xl hover:bg-green-600 transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce-slow"
        style={{ animation: 'bounce 2s infinite' }}
      >
        <i className="fab fa-whatsapp"></i>
      </a>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};
