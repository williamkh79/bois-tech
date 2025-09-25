interface LogoModernProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function LogoModern({ className = "", size = 'md' }: LogoModernProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  return (
    <div className={`${sizeClasses[size]} rounded-xl overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 p-1 shadow-lg hover:shadow-xl transition-all duration-300 ${className}`} style={{background: 'linear-gradient(to bottom right, rgba(121, 188, 212, 0.7), rgba(121, 188, 212, 0.9))'}}>
      <div className="w-full h-full rounded-lg overflow-hidden bg-white flex items-center justify-center">
        <img
          src="/src/assest/bois_tech-removebg-preview.png"
          alt="Bois Tech Logo"
          className="w-full h-full object-contain p-1"
          onError={(e) => {
            // Fallback if image fails to load
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-lg rounded-lg" style="background: linear-gradient(to bottom right, rgba(121, 188, 212, 0.7), rgba(121, 188, 212, 0.9))">BT</div>';
            }
          }}
        />
      </div>
    </div>
  );
}
