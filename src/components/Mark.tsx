// Monograma: a mesma grade de pontos da hero, em 3x3.
// Um ponto está "aceso"; no hover do link pai ele anda pela grade (só CSS, transform).
export default function Mark({ size = 22 }: { size?: number }) {
  const dots = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      dots.push(<rect key={`${r}${c}`} x={c * 8} y={r * 8} width="4" height="4" />);
    }
  }
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <g className="mark__grid">{dots}</g>
      <rect className="mark__lit" x="16" y="16" width="4" height="4" />
    </svg>
  );
}
