interface TestimonialMessageProps {
  message: string;
  avatar: string;
  name: string;
  time?: string;
}

export function TestimonialMessage({ message, avatar, name, time = "Agora" }: TestimonialMessageProps) {
  return (
    <div className="flex gap-3 items-start animate-fade-in-up">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-2xl flex-shrink-0 border-2 border-primary/20">
        {avatar}
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-semibold text-foreground">{name}</span>
          <span className="text-xs text-muted-foreground">{time}</span>
        </div>
        <div className="bg-card border border-border rounded-2xl rounded-tl-none px-4 py-3 shadow-lg">
          <p className="text-foreground">{message}</p>
        </div>
      </div>
    </div>
  );
}
