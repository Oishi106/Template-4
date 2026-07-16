interface WaveDividerProps {
  fill?: string;
  flip?: boolean;
}

export default function WaveDivider({ fill = '#161F2C', flip = false }: WaveDividerProps) {
  return (
    <div className="wave-divider" style={{ transform: flip ? 'rotate(180deg)' : 'none' }}>
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path
          d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 L1200,60 L0,60 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
