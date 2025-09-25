interface LogoWithTransparentBgProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function LogoWithTransparentBg({ className = "", size = 'md' }: LogoWithTransparentBgProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  return (
    <div className={`${sizeClasses[size]} rounded-lg overflow-hidden shadow-lg bg-white ${className}`}>
      <img
        src="/src/assest/bois_tech-removebg-preview.png"
        alt="Bois Tech Logo"
        className="w-full h-full object-cover"
        style={{ backgroundColor: 'transparent' }}
        onError={(e) => {
          // Fallback if image fails to load
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const parent = target.parentElement;
          if (parent) {
            parent.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-lg" style="background: linear-gradient(to bottom right, rgba(121, 188, 212, 0.7), rgba(121, 188, 212, 0.9))">BT</div>';
          }
        }}
      />
    </div>
  );
}
