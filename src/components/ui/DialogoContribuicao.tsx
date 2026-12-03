import { useEffect, useId, useRef } from "react";
import { useTravarRolagem } from "../../hooks/useTravarRolagem";

interface DialogoContribuicaoProps {
  titulo: string;
  descricao: string;
  emails: readonly string[];
  aberto: boolean;
  aoFechar: () => void;
  rotuloFechar: string;
}

// O <dialog> nativo dá o foco preso, o Esc e a volta do foco ao botão que abriu.
export function DialogoContribuicao({
  titulo,
  descricao,
  emails,
  aberto,
  aoFechar,
  rotuloFechar,
}: DialogoContribuicaoProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();
  const idDescricao = useId();
  useTravarRolagem(aberto);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (aberto && !dialogo.open) dialogo.showModal();
    if (!aberto && dialogo.open) dialogo.close();
  }, [aberto]);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    // O <dialog> não tem preenchimento: o clique que cai nele mesmo veio do fundo, fora do cartão.
    const aoClicar = (evento: MouseEvent) => {
      if (evento.target === dialogo) dialogo.close();
    };
    dialogo.addEventListener("click", aoClicar);
    return () => {
      dialogo.removeEventListener("click", aoClicar);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={idTitulo}
      aria-describedby={idDescricao}
      onClose={aoFechar}
      className="m-auto max-h-dvh w-80 max-w-full overscroll-contain rounded-raio-14 bg-cartao-teatro p-0 text-ruina-600 backdrop:bg-transparent md:w-149"
    >
      <div className="relative flex flex-col gap-6 px-4.5 py-5.5 md:p-7 lg:px-13 lg:py-9.25">
        <button
          type="button"
          onClick={aoFechar}
          aria-label={rotuloFechar}
          className="absolute top-3.75 right-3.75 flex size-6.5 items-center justify-center rounded-raio-cheio bg-fechar-fundo/64 transition-transform duration-300 ease-out-cubic after:absolute after:-inset-2.25 hover:scale-110 focus-visible:outline-2 focus-visible:outline-fechar-traco"
        >
          <span aria-hidden className="relative size-3">
            <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 rotate-45 rounded-raio-1 bg-fechar-traco" />
            <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 -rotate-45 rounded-raio-1 bg-fechar-traco" />
          </span>
        </button>
        <div className="flex flex-col gap-3 pr-8">
          <h2
            id={idTitulo}
            className="font-newsreader text-28 leading-none font-semibold md:text-32"
          >
            {titulo}
          </h2>
          <p
            id={idDescricao}
            className="font-public-sans text-16 leading-5.75 tracking-texto lg:text-18 lg:leading-6.5"
          >
            {descricao}
          </p>
        </div>
        <ul className="flex flex-col gap-2">
          {emails.map((email) => (
            <li key={email}>
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-11 items-center font-ibm-plex-mono text-16 leading-texto font-semibold tracking-texto break-all hover:underline hover:decoration-from-font focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:text-18"
              >
                {email}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
