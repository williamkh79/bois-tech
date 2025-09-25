import { useState } from 'react';

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      id: 'call',
      label: 'Call Us',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
      ),
      action: () => window.open('tel:+96176607296', '_self'),
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 2.295c-5.477 0-9.922 4.445-9.922 9.922 0 1.752.459 3.398 1.258 4.826L2 21.7l4.847-1.271c1.367.735 2.934 1.135 4.57 1.135 5.477 0 9.922-4.445 9.922-9.922S17.494 2.295 12.017 2.295zm5.884 14.153c-.252.708-1.252 1.297-2.047 1.464-.524.108-1.209.195-3.52-.756-2.848-1.173-4.682-4.049-4.826-4.237-.144-.188-1.173-1.565-1.173-2.986s.744-2.122 1.009-2.414c.265-.292.577-.365.77-.365.194 0 .388.009.558.017.179.008.419-.068.655.499.244.587.83 2.029.903 2.177.072.148.12.32.024.508-.096.188-.144.305-.288.468-.144.164-.304.366-.433.493-.144.148-.295.308-.127.604.168.296.744 1.229 1.597 1.99 1.098.98 2.023 1.283 2.31 1.427.287.144.453.12.62-.073.167-.194.72-.842.912-1.13.192-.289.385-.24.649-.144.264.096 1.677.791 1.964.935.287.144.478.216.548.337.072.12.072.708-.18 1.416z"/>
        </svg>
      ),
      action: () => window.open('https://wa.me/96176607296', '_blank'),
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    },
    {
      id: 'email',
      label: 'Email Us',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
        </svg>
      ),
      action: () => window.open('mailto:contact@boistech.com', '_self'),
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      id: 'location',
      label: 'Location',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
        </svg>
      ),
      action: () => window.open('https://maps.google.com/?q=Lebanon', '_blank'),
      color: 'from-red-500 to-red-600',
      hoverColor: 'hover:from-red-600 hover:to-red-700'
    }
  ];

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Action Buttons */}
      <div className={`absolute bottom-16 left-0 space-y-3 transition-all duration-300 transform ${
        isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
        {actions.map((action, index) => (
          <div
            key={action.id}
            className={`transform transition-all duration-300 ${
              isOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            <button
              onClick={() => {
                action.action();
                setIsOpen(false);
              }}
              className={`group flex items-center space-x-3 bg-gradient-to-r ${action.color} ${action.hoverColor} text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300`}
            >
              <span className="group-hover:animate-bounce-subtle">{action.icon}</span>
              <span className="text-sm font-medium whitespace-nowrap">{action.label}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-blue-600 text-white shadow-2xl hover:shadow-primary-500/25 transform transition-all duration-300 flex items-center justify-center group ${
          isOpen ? 'rotate-45 scale-110' : 'hover:scale-110'
        }`}
      >
        {isOpen ? (
          <svg className="w-6 h-6 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-6 h-6 group-hover:animate-bounce-subtle" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        )}
      </button>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1 -left-1 w-4 h-4 bg-primary-400 rounded-full opacity-20 animate-ping" style={{ animationDelay: '0s' }}></div>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-400 rounded-full opacity-30 animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -top-2 -right-2 w-2 h-2 bg-cyan-400 rounded-full opacity-40 animate-ping" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
}