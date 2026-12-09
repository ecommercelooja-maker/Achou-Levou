import { NextResponse, type NextRequest } from "next/server";
import { GRUPOS, LINKS_WHATSAPP, type SlugGrupo } from "@/config";

export function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  const grupo = GRUPOS[params.slug as SlugGrupo] ?? GRUPOS.achadinhos;
  // O botão "Prefiro Telegram" (?p=telegram) leva ao 2º grupo de WhatsApp; o principal, ao 1º.
  const destino =
    req.nextUrl.searchParams.get("p") === "telegram"
      ? LINKS_WHATSAPP[1] || LINKS_WHATSAPP[0]
      : grupo.whatsapp || LINKS_WHATSAPP[0];

  // Enquanto o link real não for configurado, volta para a LP.
  return NextResponse.redirect(destino || new URL("/#exemplos", req.url), 302);
}
