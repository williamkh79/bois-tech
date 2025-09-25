interface LogoPureProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function LogoPure({ className = "", size = 'md' }: LogoPureProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img
        src="/logo.png"
        alt="Bois Tech Logo"
        className="w-full h-full object-contain drop-shadow-lg hover:drop-shadow-xl transition-all duration-300"
        onError={(e) => {
          // Fallback if image fails to load
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const parent = target.parentElement;
          if (parent) {
            parent.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white font-bold text-lg rounded-lg">BT</div>';
          }
        }}
      />
    </div>
  );
}
