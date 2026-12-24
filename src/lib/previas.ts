import type { Checagem } from "./modelo";

/** Máximo de checagens que cada artigo mostra na capa. As demais ficam na página do artigo. */
export const LIMITE_PREVIAS = 4;

type Previas = {
  /** As primeiras checagens do artigo, na ordem do conteúdo. */
  visiveis: Checagem[];
  /** Quantas ficaram de fora da capa. */
  restantes: number;
  /** A primeira que ficou de fora, para o link continuar de onde a capa parou. */
  proxima?: Checagem;
};

/** Separa as checagens que aparecem na capa das que ficam só no artigo. */
export function separarPrevias(checagens: Checagem[]): Previas {
  return {
    visiveis: checagens.slice(0, LIMITE_PREVIAS),
    restantes: Math.max(0, checagens.length - LIMITE_PREVIAS),
    proxima: checagens[LIMITE_PREVIAS],
  };
}
