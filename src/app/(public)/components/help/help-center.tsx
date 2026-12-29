"use client";

import { useMemo, useState } from "react";

const topics = [
  {
    number: "01",
    title: "Comprar un vehículo",
    description: "Conocé cómo consultar y avanzar con una compra.",
    target: "comprar",
    mark: "↗",
  },
  {
    number: "02",
    title: "Vender tu vehículo",
    description: "Te acompañamos durante la gestión de venta.",
    target: "vender",
    mark: "↗",
  },
  {
    number: "03",
    title: "Financiación y permutas",
    description: "Consultá las alternativas para tu operación.",
    target: "operaciones",
    mark: "↗",
  },
  {
    number: "04",
    title: "Documentación",
    description: "Información sobre trámites y transferencias.",
    target: "documentacion",
    mark: "↗",
  },
];

const questions = [
  {
    id: "comprar",
    category: "COMPRAR",
    question: "¿Cómo puedo comprar uno de los vehículos publicados?",
    answer:
      "Ingresá al catálogo, elegí el vehículo que te interesa y comunicate con nuestro equipo. Te ayudaremos a confirmar su disponibilidad, conocer más detalles y coordinar los siguientes pasos.",
    keywords: "comprar catálogo vehículo adquirir operación",
  },
  {
    id: "consultar",
    category: "COMPRAR",
    question: "¿Cómo puedo consultar por un vehículo en particular?",
    answer:
      "Podés comunicarte con nosotros desde la página de contacto. Indicá el vehículo que te interesa y, si es posible, compartí el enlace o su nombre para que podamos identificarlo.",
    keywords: "consulta información modelo características contacto",
  },
  {
    id: "disponibilidad",
    category: "COMPRAR",
    question: "¿Los vehículos del catálogo están disponibles?",
    answer:
      "El catálogo muestra los vehículos que presentamos en nuestra web, pero la disponibilidad puede cambiar. Antes de acercarte o avanzar con una operación, consultanos para confirmar el estado del vehículo.",
    keywords: "disponibilidad stock publicado catálogo vendido",
  },
  {
    id: "reservas",
    category: "COMPRAR",
    question: "¿Cómo funciona la reserva de un vehículo?",
    answer:
      "Las condiciones de reserva pueden depender del vehículo y de cada operación. Antes de realizar cualquier pago, comunicate con nuestro equipo para conocer las condiciones, los pasos y la documentación correspondiente.",
    keywords: "reserva señar pago anticipo condiciones",
  },
  {
    id: "vender",
    category: "VENTAS",
    question: "¿Puedo vender mi vehículo a través de Virtual Cars?",
    answer:
      "Sí. Podés contactarnos para contarnos sobre tu vehículo y conocer cómo trabajamos. Nuestro equipo te explicará el proceso de gestión y los pasos necesarios para avanzar.",
    keywords: "vender venta publicar vehículo ofrecer auto",
  },
  {
    id: "permuta",
    category: "OPERACIONES",
    question: "¿Puedo entregar mi vehículo como parte de pago?",
    answer:
      "Podés consultarnos por una permuta. La posibilidad y las condiciones se analizan según el vehículo que entregás, el que te interesa y las características de la operación.",
    keywords: "permuta parte pago entregar usado cambiar",
  },
  {
    id: "financiacion",
    category: "OPERACIONES",
    question: "¿Virtual Cars ofrece financiación?",
    answer:
      "Podés consultar por alternativas de financiación para el vehículo que te interesa. Las opciones, requisitos y condiciones deben confirmarse con nuestro equipo para cada operación.",
    keywords: "financiación cuotas financiar crédito requisitos",
  },
  {
    id: "documentacion",
    category: "DOCUMENTACIÓN",
    question: "¿Qué documentación necesito para realizar una operación?",
    answer:
      "La documentación puede variar según el tipo de operación, el vehículo y las personas involucradas. Cuando nos cuentes tu caso, te indicaremos qué documentación corresponde preparar.",
    keywords: "documentos papeles requisitos documentación operación",
  },
  {
    id: "transferencia",
    category: "DOCUMENTACIÓN",
    question: "¿Quién se ocupa de la transferencia del vehículo?",
    answer:
      "La gestión automotor forma parte de nuestro acompañamiento. Te explicaremos cómo se organiza la transferencia y qué pasos corresponden según las características de la operación.",
    keywords: "transferencia trámite titularidad registro gestión",
  },
  {
    id: "garantias",
    category: "VEHÍCULOS",
    question: "¿Los vehículos cuentan con garantía?",
    answer:
      "Las condiciones pueden variar según cada vehículo y operación. Consultanos por el vehículo que te interesa para recibir información clara sobre las condiciones aplicables antes de avanzar.",
    keywords: "garantía garantías cobertura condiciones vehículo",
  },
];

const filters = ["TODAS", "COMPRAR", "VENTAS", "OPERACIONES", "DOCUMENTACIÓN", "VEHÍCULOS"];

export default function HelpCenter() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("TODAS");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const filteredQuestions = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return questions.filter((item) => {
      const matchesFilter =
        activeFilter === "TODAS" || item.category === activeFilter;

      const searchableText =
        `${item.question} ${item.answer} ${item.keywords}`.toLowerCase();

      const matchesSearch =
        !normalizedSearch || searchableText.includes(normalizedSearch);

      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter]);

  function selectTopic(target: string) {
    setActiveFilter("TODAS");
    setSearch("");
    setOpenQuestion(target);

    window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 50);
  }

  return (
    <main className="bg-[#f2f1ed] text-[#151613]">
      {/* HERO */}
      <section className="px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-[max(7vw,48px)] lg:pb-24 lg:pt-[75px]">
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[1fr_.7fr] lg:gap-20">
            <div>
              <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.2em] text-[#77796f] sm:text-[10px]">
                <span className="h-0.5 w-[21px] bg-[#f5c400]" />
                VIRTUAL CARS · CENTRO DE AYUDA
              </p>

              <h1 className="mb-0 mt-7 max-w-[760px] text-[clamp(48px,8vw,88px)] font-medium leading-[.95] tracking-[-.08em]">
                ¿En qué podemos
                <em className="block font-serif font-normal text-[#85877e]">
                  ayudarte?
                </em>
              </h1>

              <p className="mb-0 mt-7 max-w-[510px] text-[12px] leading-[2] text-[#73756c] sm:text-[13px]">
                Encontrá respuestas sobre nuestros vehículos, servicios y
                operaciones. Estamos para acompañarte en cada paso.
              </p>
            </div>

            <div className="relative flex min-h-[190px] flex-col justify-between overflow-hidden bg-[#151613] p-6 text-[#fffefa] sm:min-h-[220px] sm:p-8">
              <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -bottom-32 right-20 h-64 w-64 rounded-full border border-white/10" />

              <div className="relative z-[1] flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-[.16em] text-white/65">
                  VIRTUAL CARS
                </span>
                <span className="grid h-9 w-9 place-items-center bg-[#f5c400] text-[16px] text-[#151613]">
                  ?
                </span>
              </div>

              <div className="relative z-[1] mt-9">
                <p className="mb-0 text-[9px] font-bold tracking-[.16em] text-[#f5c400]">
                  ESTAMOS PARA AYUDARTE
                </p>
                <p className="mb-0 mt-3 max-w-[300px] text-[22px] font-medium leading-[1.15] tracking-[-.04em] sm:text-[27px]">
                  Cada respuesta es un paso más en tu camino.
                </p>
              </div>
            </div>
          </div>

          {/* BUSCADOR */}
          <div className="mt-12 border border-[#151613]/10 bg-[#fffefa] p-2 sm:mt-16 sm:flex sm:items-center sm:gap-3 sm:p-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center text-[22px] text-[#85877e]" aria-hidden="true">
              ⌕
            </span>
            <input
              className="h-12 w-full bg-transparent px-2 text-[12px] text-[#151613] outline-none placeholder:text-[#a0a197] sm:text-[13px]"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscá una pregunta, un tema o una palabra clave..."
              aria-label="Buscar en el centro de ayuda"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="px-4 py-3 text-[10px] font-bold text-[#73756c] transition hover:text-[#151613]"
              >
                LIMPIAR
              </button>
            )}
          </div>
        </div>
      </section>

      {/* TEMAS */}
      <section className="bg-[#fffefa] px-5 py-16 sm:px-8 sm:py-20 lg:px-[max(7vw,48px)]">
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-0 text-[9px] font-bold tracking-[.18em] text-[#85877e]">
                EXPLORÁ POR TEMA
              </p>
              <h2 className="mb-0 mt-3 text-[clamp(29px,4vw,42px)] font-medium tracking-[-.065em]">
                ¿Qué necesitás saber?
              </h2>
            </div>
            <p className="mb-0 max-w-[350px] text-[11px] leading-[1.8] text-[#85877e]">
              Elegí una categoría para encontrar rápidamente la información
              que estás buscando.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-[#151613]/10 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <button
                key={topic.number}
                type="button"
                onClick={() => selectTopic(topic.target)}
                className="group flex min-h-[190px] flex-col items-start bg-[#fffefa] p-6 text-left transition-colors hover:bg-[#f2f1ed] sm:p-7"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[.12em] text-[#a0a197]">
                    {topic.number}
                  </span>
                  <span className="text-[17px] text-[#85877e] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#151613]">
                    {topic.mark}
                  </span>
                </div>

                <span className="mb-0 mt-8 text-[17px] font-medium tracking-[-.04em]">
                  {topic.title}
                </span>
                <span className="mb-0 mt-2 max-w-[230px] text-[10px] leading-[1.8] text-[#85877e]">
                  {topic.description}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section
        id="preguntas"
        className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-[max(7vw,48px)]"
      >
        <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-24">
          <div>
            <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-[#85877e]">
              <span className="h-0.5 w-[19px] bg-[#f5c400]" />
              RESPUESTAS CLARAS
            </p>

            <h2 className="mb-0 mt-5 max-w-[430px] text-[clamp(36px,5vw,56px)] font-medium leading-[1] tracking-[-.075em]">
              Preguntas
              <em className="block font-serif font-normal text-[#85877e]">
                frecuentes.
              </em>
            </h2>

            <p className="mb-0 mt-6 max-w-[350px] text-[11px] leading-[2] text-[#73756c]">
              Reunimos algunas de las consultas más habituales para que
              encuentres la información que necesitás.
            </p>

            <div className="mt-9 flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setOpenQuestion(null);
                  }}
                  aria-pressed={activeFilter === filter}
                  className={`border px-3 py-2 text-[8px] font-bold tracking-[.08em] transition ${
                    activeFilter === filter
                      ? "border-[#151613] bg-[#151613] text-[#fffefa]"
                      : "border-[#151613]/15 bg-transparent text-[#73756c] hover:border-[#151613]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5 flex items-center justify-between border-b border-[#151613]/15 pb-4">
              <span className="text-[9px] font-bold tracking-[.14em] text-[#85877e]">
                BASE DE CONOCIMIENTO
              </span>
              <span className="text-[10px] tabular-nums text-[#85877e]">
                {filteredQuestions.length.toString().padStart(2, "0")} RESULTADOS
              </span>
            </div>

            <div className="flex flex-col">
              {filteredQuestions.map((item, index) => {
                const isOpen = openQuestion === item.id;

                return (
                  <article
                    key={item.id}
                    id={item.id}
                    className="scroll-mt-28 border-b border-[#151613]/15"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : item.id)
                      }
                      className="flex w-full items-center gap-4 py-6 text-left sm:py-7"
                      aria-expanded={isOpen}
                    >
                      <span className="hidden w-7 shrink-0 text-[9px] font-bold text-[#b0afa6] sm:block">
                        {(index + 1).toString().padStart(2, "0")}
                      </span>

                      <span className="flex-1">
                        <span className="mb-2 block text-[8px] font-bold tracking-[.14em] text-[#85877e]">
                          {item.category}
                        </span>
                        <span className="block text-[13px] font-medium leading-[1.5] tracking-[-.02em] sm:text-[15px]">
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center border border-[#151613]/15 text-[17px] transition ${
                          isOpen
                            ? "rotate-45 border-[#f5c400] bg-[#f5c400]"
                            : "rotate-0"
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mb-0 max-w-[650px] pb-7 pl-0 text-[11px] leading-[2] text-[#73756c] sm:pl-11 sm:text-[12px]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}

              {filteredQuestions.length === 0 && (
                <div className="py-14 text-center">
                  <span className="text-[28px] text-[#a0a197]">⌕</span>
                  <p className="mb-0 mt-3 text-[14px] font-medium">
                    No encontramos resultados.
                  </p>
                  <p className="mb-0 mt-2 text-[11px] text-[#85877e]">
                    Probá con otras palabras o cambiá la categoría.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("TODAS");
                    }}
                    className="mt-5 border-b border-[#151613] pb-1 text-[10px] font-bold"
                  >
                    Ver todas las preguntas
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="bg-[#151613] px-5 py-16 text-[#fffefa] sm:px-8 sm:py-20 lg:px-[max(7vw,48px)]">
        <div className="mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="mb-0 text-[9px] font-bold tracking-[.18em] text-white/50">
              ¿NO ENCONTRASTE LO QUE BUSCABAS?
            </p>
            <h2 className="mb-0 mt-4 max-w-[600px] text-[clamp(30px,5vw,48px)] font-medium leading-[1.05] tracking-[-.065em]">
              Estamos para ayudarte.
            </h2>
            <p className="mb-0 mt-4 max-w-[470px] text-[11px] leading-[1.9] text-white/55">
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
    </main>
  );
}