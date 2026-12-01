import { Link } from "react-router";
import type { Historia } from "../../types/pagina-inicial";

interface CartaoHistoriaProps {
  historia: Historia;
  botao: string;
  /** Cor do título e estilo do botão no Mobile, que no frame mudam no terceiro cartão. */
  classeTitulo?: string;
  classeBotao?: string;
}

// O Figma troca a variante inteira no hover (sem transição): fundo azul, título branco e maior, botão com borda branca.
export function CartaoHistoria({
  historia,
  botao,
  classeTitulo = "text-rio-700",
  classeBotao = "border-transparent bg-botao-historia text-noite-100",
}: CartaoHistoriaProps) {
  return (
    <Link
      to={historia.rota}
      className="group flex h-37.75 w-53.75 shrink-0 flex-col items-center justify-center gap-4.5 rounded-raio-2 bg-branco/67 p-5 shadow-elevado hover:bg-botao-historia focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rio-700 lg:h-38.75 lg:w-63.25 lg:gap-5.5"
    >
      <span
        className={`h-12.25 text-center font-newsreader text-20 leading-none font-semibold whitespace-pre-line group-hover:text-branco md:text-rio-700 md:group-hover:text-branco lg:text-28 lg:text-titulo-historia lg:group-hover:text-30 lg:group-hover:text-branco ${classeTitulo}`}
      >
        {historia.titulo}
      </span>
      <span
        className={`inline-flex min-h-11 items-center justify-center rounded-raio-12 borda-1-5 px-3.5 py-2 font-work-sans text-14 leading-normal font-medium whitespace-nowrap group-hover:border-branco group-hover:bg-botao-historia group-hover:text-noite-100 md:w-43.5 md:border-transparent md:bg-botao-historia md:text-noite-100 md:group-hover:border-branco lg:w-auto lg:text-16 ${classeBotao}`}
      >
        {botao}
      </span>
    </Link>
  );
}
