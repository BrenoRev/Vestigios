import logoUfpe from "../assets/images/logo-ufpe.webp?responsiva";
import logoVestigios from "../assets/images/logo-vestigios-rodape.webp?responsiva";
import predioEmTraco from "../assets/textures/predio-em-traco-rodape.webp?responsiva";
import type { ConteudoRodape } from "../types/pagina-inicial";
import { creditoEquipe } from "./creditos";
import { pendente } from "./pendente";

/** Nomes da equipe: créditos do README (fonte confirmada); o Figma traz "Nome nome" como modelo. */
export const rodape: ConteudoRodape = {
  alvo: "rodape",
  logoUfpe: {
    arquivo: logoUfpe,
    alt: "Brasão da Universidade Federal de Pernambuco (UFPE).",
    ...creditoEquipe,
    acervo: "Universidade Federal de Pernambuco (UFPE)",
  },
  logoVestigios: {
    arquivo: logoVestigios,
    alt: "Vestígios",
    ...creditoEquipe,
  },
  apresentacao:
    "O vestigios é um projeto desenvolvido no âmbito da disciplina Narrativas Inovadoras, da Universidade Federal de Pernambuco (UFPE), durante o semestre letivo 2026.2.\n\nA atividade reúne estudantes dos cursos de Design, Jornalismo e Computação do Campus Recife em uma experiência interdisciplinar de criação, pesquisa e experimentação narrativa, explorando diferentes linguagens e perspectivas para contar histórias sobre a cidade.",
  textura: { arquivo: predioEmTraco, alt: "", ...creditoEquipe },
  docente: {
    titulo: "Equipe Docente",
    pessoas: ["Nivan Ferreira", "Guilherme Ranoya", "Rodrigo Cunha"],
  },
  discente: {
    titulo: "Equipe Discente",
    cursos: [
      {
        curso: "Computação",
        pessoas: [
          "Arthur Jorge Barros Costa",
          "Breno Silva Xavier de Souza",
          "Carolina Gabriela de Arruda Brito dos Santos",
          "Elena Pimentel de Andrade Oliveira",
          "Isaac Dias Marques da Silva",
          "João Henrique Portela de Brito Sousa",
          "Raissa Machado Figueiredo",
        ],
      },
      {
        curso: "Design",
        pessoas: [
          "Alex Viriato Souza",
          "Annah Marcelly Silva e Souza Paixão",
          "Débora Lemos de Barros Lima",
          "Raphaella Vitoria da Silva Ferreira",
        ],
      },
      {
        curso: "Jornalismo",
        pessoas: [
          "Isabelle Arruda Annes e Silva",
          "Jessica Oliveira da Silva",
          "Sofia de Souza Rodrigues",
          "Witória Maria Ribeiro de Souza",
        ],
      },
    ],
  },
  emails: pendente(
    "e-mails da equipe docente e discente para o rodapé (o Figma mostra nome.nome@ufpe.com.br como modelo sob cada nome), responsável",
  ),
  contribuicao: {
    titulo: "Contribua com a memória da cidade",
    descricao:
      "Conhece um imóvel histórico em situação de abandono? Compartilhe sua história conosco.",
    botao: "Enviar contribuição por email",
  },
};
