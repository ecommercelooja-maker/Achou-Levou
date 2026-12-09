import { NextResponse, type NextRequest } from "next/server";
import { GRUPOS, LINKS_WHATSAPP, TELEGRAM, WHATSAPP_ALTERNAR, type SlugGrupo } from "@/config";

// Sorteia o grupo a cada clique: a rota não pode ficar em cache.
export const dynamic = "force-dynamic";

function linkWhatsapp() {
  const ativos = LINKS_WHATSAPP.slice(0, Math.max(1, WHATSAPP_ALTERNAR));
  return ativos[Math.floor(Math.random() * ativos.length)];
}

export function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  const grupo = GRUPOS[params.slug as SlugGrupo] ?? GRUPOS.achadinhos;
  const destino =
    req.nextUrl.searchParams.get("p") === "telegram" ? TELEGRAM : grupo.whatsapp || linkWhatsapp();

  // Enquanto o link real não for configurado, volta para a LP.
  const resposta = NextResponse.redirect(destino || new URL("/#exemplos", req.url), 302);
  resposta.headers.set("Cache-Control", "no-store");
  return resposta;
}
