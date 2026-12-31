export default function HelpContactCta() {
  return (
    <section className="bg-[#151613] px-5 py-16 text-[#fffefa] sm:px-8 sm:py-20 lg:px-[max(7vw,48px)]">
      <div className="mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <p className="mb-0 text-[9px] font-bold tracking-[.18em] text-[#c6c6c0]">
            ¿NO ENCONTRASTE LO QUE BUSCABAS?
          </p>

          <h2 className="mb-0 mt-4 max-w-[600px] text-[clamp(30px,5vw,48px)] font-medium leading-[1.05] tracking-[-.065em]">
            Estamos para ayudarte.
          </h2>

          <p className="mb-0 mt-4 max-w-[470px] text-[11px] leading-[1.9] text-[#c6c6c0]">
            Si tu consulta es más específica, ponete en contacto con
            nuestro equipo. Vamos a ayudarte a encontrar una respuesta.
          </p>
        </div>

        <a
          href="/contact"
          className="inline-flex min-h-[50px] w-full items-center justify-center gap-8 bg-[#f5c400] px-7 text-[10px] font-bold text-[#151613] transition hover:-translate-y-0.5 hover:bg-[#ffda36] sm:w-auto sm:min-w-[210px] motion-reduce:transition-none"
        >
          Ir a contacto
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}