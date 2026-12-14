export default function CurvedDivider({ fill = '#FFFFFF', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative -mt-1 w-full overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-12"
      >
        <path
          d="M0,24 C360,58 1080,-10 1440,26 L1440,54 L0,54 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
