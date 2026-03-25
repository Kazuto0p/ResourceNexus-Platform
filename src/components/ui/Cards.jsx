export function GlassCard({ children, className = '', ...props }) {
  return (
    <div className={`glass-card p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function GlowCard({ children, className = '', ...props }) {
  return (
    <div className={`glass-card p-6 border-primary/30 hover:shadow-[0_0_30px_rgba(0,255,178,0.2)] transition-shadow duration-300 ${className}`} {...props}>
      {children}
    </div>
  );
}
