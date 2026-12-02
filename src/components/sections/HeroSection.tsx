import { ArrowDownIcon } from "@phosphor-icons/react";
import { ehPendente } from "../../content/pendente";
import type { ConteudoHero } from "../../types/pagina-inicial";
import { Container } from "../layout/Container";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { Logo } from "../ui/Logo";

interface HeroSectionProps {
  conteudo: ConteudoHero;
}

export function HeroSection({ conteudo }: HeroSectionProps) {
  const { fundo, titulo, subtitulo, seta } = conteudo;

  return (
    <section id="hero" className="relative overflow-hidden bg-fundo-hero">
      {ehPendente(fundo) ? null : (
        <>
          <ImagemResponsiva
            imagem={fundo}
            sizes="100vw"
            primeiraDobra
            className="absolute inset-0 size-full object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-fundo-hero/80" />
        </>
      )}
      <Container className="relative flex flex-col gap-12 pt-15 pb-8 md:items-end md:pt-30.5 lg:pt-32.5">
        <div className="flex w-full flex-col gap-4.5 md:gap-6.75 lg:gap-10">
          <Logo className="w-25 bg-ruina-100 md:w-32.5 lg:w-43.5" />
          <div className="flex flex-col gap-3.5">
            <h1 className="font-newsreader text-36 leading-none font-semibold text-pagina md:text-48 lg:text-64">
              {titulo.map((linha, indice) => (
                <span
                  key={indice}
                  className={indice === 0 ? "block" : "md:block"}
                >
                  {linha}{" "}
                </span>
              ))}
            </h1>
            <p className="font-public-sans text-20 leading-none tracking-texto text-texto-hero md:max-w-150 md:text-24 lg:max-w-179.5 lg:text-28">
              {subtitulo}
            </p>
          </div>
        </div>
        <a
          href={`#${seta.alvo}`}
          aria-label={seta.rotulo}
          // No Mobile o desenho tem 36px; o ::after leva a área de toque a 44px sem mudar a seta.
          className="relative flex size-9 shrink-0 items-center justify-center text-pagina transition-transform duration-300 ease-out-cubic after:absolute after:-inset-1 hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:size-12 lg:size-15"
        >
          <ArrowDownIcon aria-hidden weight="light" className="size-full" />
        </a>
      </Container>
    </section>
  );
}
