import { useState } from "react";
import {
  Link,
  NavigationType,
  useLocation,
  useNavigationType,
} from "react-router";
import { useTransicaoDaRota } from "../../hooks/useTransicaoDaRota";
import type { Historia } from "../../types/pagina-inicial";

/** Tamanhos do cartão, do título e do botão em cada breakpoint, lidos do frame. */
export interface MedidasCartaoHistoria {
  cartao: string;
  titulo: string;
  botao: string;
}

const MEDIDAS_CAPITULO: MedidasCartaoHistoria = {
  cartao: "h-37.75 w-53.75 gap-4.5 lg:h-38.75 lg:w-63.25 lg:gap-5.5",
  titulo:
    "h-12.25 text-20 group-hover:text-branco md:text-rio-700 md:group-hover:text-branco lg:text-28 lg:text-titulo-historia lg:group-hover:scale-107 lg:group-hover:text-branco",
  botao:
    "group-hover:border-branco group-hover:bg-botao-historia group-hover:text-noite-100 md:w-43.5 md:border-transparent md:bg-botao-historia md:text-noite-100 md:group-hover:border-branco lg:w-auto lg:text-16",
};

interface CartaoHistoriaProps {
  historia: Historia;
  botao: string;
  /** Cor do título e estilo do botão no Mobile, que no frame mudam no terceiro cartão. */
  classeTitulo?: string;
  classeBotao?: string;
  /** O padrão é o Cap. 4; "Conheça outras histórias" (subpágina do Teatro) usa outros tamanhos. */
  medidas?: MedidasCartaoHistoria;
}

// O Figma troca a variante inteira no hover: fundo azul, título branco e maior (28 → 30 px), botão com
// borda branca. O aumento do título vira `scale` (30/28 ≈ 107%): mudar o corpo da fonte quebrava o título
// em mais linhas e o jogava por baixo do botão.
export function CartaoHistoria({
  historia,
  botao,
  classeTitulo = "text-rio-700",
  classeBotao = "border-transparent bg-botao-historia text-noite-100",
  medidas = MEDIDAS_CAPITULO,
}: CartaoHistoriaProps) {
  const [abrindo, setAbrindo] = useState(false);
  const tipoNavegacao = useNavigationType();
  const { pathname } = useLocation();
  // Só a ida e as voltas por POP ligam o cartão ao cabeçalho: o POP (seta, quando o leitor veio do cartão, ou o "voltar"
  // do navegador) restaura a rolagem com o cartão à vista; numa volta por PUSH (história aberta direto) a página abre no
  // topo e o cabeçalho voaria até um cartão fora da tela.
  const estiloTransicao = useTransicaoDaRota(
    historia.rota,
    abrindo || tipoNavegacao === NavigationType.Pop,
  );

  return (
    <Link
      to={historia.rota}
      state={{ origem: pathname }}
      viewTransition
      onClick={() => {
        setAbrindo(true);
      }}
      style={estiloTransicao}
      className={`group flex shrink-0 flex-col items-center justify-center rounded-raio-2 bg-branco/67 p-5 shadow-elevado hover:bg-botao-historia focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rio-700 ${medidas.cartao}`}
    >
      <span
        className={`text-center font-newsreader leading-none font-semibold whitespace-pre-line transition-transform duration-300 ease-out-cubic ${medidas.titulo} ${classeTitulo}`}
      >
        {historia.titulo}
      </span>
      <span
        className={`inline-flex min-h-11 items-center justify-center rounded-raio-12 borda-1-5 px-3.5 py-2 font-work-sans text-14 leading-normal font-medium whitespace-nowrap ${medidas.botao} ${classeBotao}`}
      >
        {botao}
      </span>
    </Link>
  );
}
