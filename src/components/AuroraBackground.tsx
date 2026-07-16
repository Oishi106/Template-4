export default function AuroraBackground() {
  return (
    <div className="aurora-bg">
      <div className="aurora-vignette" />

      {/* Gradient blobs */}
      <div
        className="aurora-blob animate-blob"
        style={{
          width: 500,
          height: 500,
          top: '-10%',
          left: '-5%',
          background: 'radial-gradient(circle, #FF6B4A 0%, transparent 70%)',
        }}
      />
      <div
        className="aurora-blob animate-blob"
        style={{
          width: 600,
          height: 600,
          top: '30%',
          right: '-10%',
          background: 'radial-gradient(circle, #FF875C 0%, transparent 70%)',
          animationDelay: '3s',
        }}
      />
      <div
        className="aurora-blob animate-blob"
        style={{
          width: 450,
          height: 450,
          bottom: '-5%',
          left: '30%',
          background: 'radial-gradient(circle, #FF6B4A 0%, transparent 70%)',
          animationDelay: '6s',
          opacity: 0.25,
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 bg-grid-pattern bg-grid-40"
        style={{ maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)' }}
      />

      <div className="aurora-haze aurora-haze-left" />
      <div className="aurora-haze aurora-haze-right" />

      {/* Floating orange circles */}
      <div className="absolute top-[20%] left-[15%] w-3 h-3 rounded-full bg-accent-primary/30 animate-float-slow" />
      <div className="absolute top-[60%] left-[80%] w-2 h-2 rounded-full bg-accent-secondary/40 animate-float-medium" />
      <div className="absolute top-[80%] left-[25%] w-4 h-4 rounded-full bg-accent-primary/20 animate-float-fast" />
      <div className="absolute top-[40%] left-[60%] w-2 h-2 rounded-full bg-accent-secondary/30 animate-float-slow" />

      {/* Noise overlay */}
      <div className="noise-overlay" />
    </div>
  );
}
