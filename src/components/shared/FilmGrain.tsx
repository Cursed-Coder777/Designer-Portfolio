export default function FilmGrain() {
  return (
    <div
      className="fixed inset-[-50%] pointer-events-none z-50"
      style={{
        opacity: 0.055,
        mixBlendMode: "multiply",
        animation: "dl-grain 0.9s steps(4) infinite",
        backgroundImage:
          'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'300\'><filter id=\'n\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'2\'/><feColorMatrix type=\'saturate\' values=\'0\'/></filter><rect width=\'300\' height=\'300\' filter=\'url(%23n)\'/></svg>")',
      }}
    />
  );
}
