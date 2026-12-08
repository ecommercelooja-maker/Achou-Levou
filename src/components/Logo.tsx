// Logo oficial "Promo Achou Levou" (arquivos em /public, gerados a partir da arte oficial com fundo transparente).
// Proporção da arte: 1236 x 1047.
export function LogoMarca({
  className,
  altura = 240,
  prioridade = false,
}: {
  className?: string;
  altura?: 240 | 480;
  prioridade?: boolean;
}) {
  return (
    <img
      className={className}
      src={`/logo-promo-achou-levou-${altura}.webp`}
      srcSet="/logo-promo-achou-levou-240.webp 283w, /logo-promo-achou-levou-480.webp 567w"
      sizes={altura === 240 ? "80px" : "160px"}
      width={1236}
      height={1047}
      alt="Promo Achou Levou"
      decoding="async"
      fetchPriority={prioridade ? "high" : undefined}
    />
  );
}

export function IconeZap() {
  // Ícone removido dos botões
  return null;
}

export function IconeTelegram() {
  // Ícone removido dos botões
  return null;
}
