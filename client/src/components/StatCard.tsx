interface StatCardProps {
  stat: string;
  description: string;
  icon?: string;
}

export function StatCard({ stat, description, icon }: StatCardProps) {
  return (
    <div className="group relative bg-gradient-to-br from-card via-card to-card/50 border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-500 hover:scale-105 cursor-pointer overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Icon */}
      {icon && (
        <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      )}
      
      {/* Content */}
      <div className="relative z-10">
        <div className="text-5xl md:text-6xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors duration-300">
          {stat}
        </div>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      {/* Animated corner accent */}
      <div className="absolute top-4 right-4 w-3 h-3 bg-primary rounded-full group-hover:animate-ping"></div>
    </div>
  );
}
