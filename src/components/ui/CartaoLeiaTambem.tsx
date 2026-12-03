import { ArrowRightIcon } from "@phosphor-icons/react";
import { useState } from "react";
import {
  Link,
  NavigationType,
  useLocation,
  useNavigationType,
} from "react-router";
import { useTransicaoDaRota } from "../../hooks/useTransicaoDaRota";
import type { HistoriaLeiaTambem } from "../../types/pagina-inicial";
import { Texto } from "./Texto";

interface CartaoLeiaTambemProps {
  historia: HistoriaLeiaTambem;
  botao: string;
}

// Mesma linguagem do `CartaoHistoria`: fundo azul, textos brancos e borda branca no botão no hover; a seta anda 4px.
export function CartaoLeiaTambem({ historia, botao }: CartaoLeiaTambemProps) {
  const [abrindo, setAbrindo] = useState(false);
  const tipoNavegacao = useNavigationType();
  const { pathname } = useLocation();
  // Igual ao `CartaoHistoria`: o cabeçalho da história só voa até o cartão na ida e nas voltas por POP.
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
      className="group flex w-full flex-col items-start gap-4 rounded-raio-2 bg-branco/67 p-5 shadow-elevado hover:bg-botao-historia focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rio-700 md:p-6"
    >
      <span className="font-newsreader text-24 leading-none font-semibold text-rio-700 group-hover:text-branco md:text-28">
        {historia.titulo}
      </span>
      <span className="flex-1 font-public-sans text-16 leading-5.75 tracking-texto text-tinta-600 group-hover:text-branco md:text-18 md:leading-6.5">
        <Texto valor={historia.teaser} />
      </span>
      <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-raio-12 borda-1-5 border-transparent bg-botao-historia px-3.5 py-2 font-work-sans text-14 leading-normal font-medium whitespace-nowrap text-noite-100 group-hover:border-branco">
        {botao}
        <ArrowRightIcon
          aria-hidden
          weight="regular"
          className="size-4 transition-transform duration-300 ease-out-cubic group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
