"use client";

import { useMemo, useRef, useState } from "react";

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

const categories = [
  { label: "TODAS", value: "TODAS" },
  { label: "COMPRAR", value: "COMPRAR" },
  { label: "VENTAS", value: "VENTAS" },
  { label: "OPERACIONES", value: "OPERACIONES" },
  { label: "DOCUMENTACIÓN", value: "DOCUMENTACIÓN" },
  { label: "VEHÍCULOS", value: "VEHÍCULOS" },
];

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

  const resultsRef = useRef<HTMLDivElement>(null);

    const categoryCounts = useMemo(() => {
    return questions.reduce<Record<string, number>>((counts, item) => {
        counts[item.category] = (counts[item.category] ?? 0) + 1;
        return counts;
    }, {});
    }, []);

    function scrollToResults() {
    window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        });
    }, 100);
    }

    function selectCategory(category: string) {
    setActiveFilter(category);
    setOpenQuestion(null);
    scrollToResults();
    }

    function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActiveFilter("TODAS");
    setOpenQuestion(null);
    scrollToResults();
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
        </div>
      </section>

      
        {/* PREGUNTAS FRECUENTES */}
        <section
        id="preguntas"
        className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-[max(7vw,48px)]"
        >
        <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-24">

            {/* COLUMNA IZQUIERDA: CATEGORÍAS */}
            <aside>
            <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-[#85877e]">
                <span className="h-0.5 w-[19px] bg-[#f5c400]" />
                CENTRO DE AYUDA
            </p>

            <h2 className="mb-0 mt-5 max-w-[430px] text-[clamp(36px,5vw,56px)] font-medium leading-[1] tracking-[-.075em]">
                Encontrá lo que
                <em className="block font-serif font-normal text-[#85877e]">
                necesitás.
                </em>
            </h2>

            <p className="mb-0 mt-6 max-w-[350px] text-[11px] leading-[2] text-[#73756c]">
                Explorá nuestras categorías y encontrá respuestas sobre cada
                parte de tu experiencia con Virtual Cars.
            </p>

            <div className="mt-10 border-t border-[#151613]/15">

                {categories.map((category, index) => {
                const count =
                    category.value === "TODAS"
                    ? questions.length
                    : categoryCounts[category.value] ?? 0;

                const selected = activeFilter === category.value;

                return (
                    <button
                    key={category.value}
                    type="button"
                    onClick={() => selectCategory(category.value)}
                    aria-pressed={selected}
                    className={`group flex w-full items-center justify-between border-b border-[#151613]/15 py-5 text-left transition ${
                        selected
                        ? "border-l-2 border-l-[#f5c400] pl-4"
                        : "border-l-2 border-l-transparent pl-4 hover:border-l-[#f5c400]"
                    }`}
                    >
                    <span className="flex flex-col gap-2">
                        <span
                        className={`text-[11px] font-bold tracking-[.09em] transition-colors ${
                            selected
                            ? "text-[#151613]"
                            : "text-[#73756c] group-hover:text-[#151613]"
                        }`}
                        >
                        {category.label}
                        </span>

                        <span className="text-[9px] text-[#85877e]">
                        {count} {count === 1 ? "pregunta" : "preguntas"}
                        </span>
                    </span>

                    <span
                        className={`text-[16px] transition-transform ${
                        selected
                            ? "translate-x-1 text-[#151613]"
                            : "text-[#a0a197] group-hover:translate-x-1"
                        }`}
                        aria-hidden="true"
                    >
                        →
                    </span>
                    </button>
                );
                })}
            </div>
            </aside>

            {/* COLUMNA DERECHA: BUSCADOR Y RESPUESTAS */}
            <div ref={resultsRef} className="scroll-mt-28">

            {/* BUSCADOR */}
            <form
                onSubmit={handleSearch}
                className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"
            >
                <div className="flex min-h-[54px] flex-1 items-center border border-[#151613]/15 bg-[#fffefa] px-4">
                <span
                    className="mr-3 text-[21px] text-[#85877e]"
                    aria-hidden="true"
                >
                    ⌕
                </span>

                <input
                    className="h-[52px] min-w-0 flex-1 bg-transparent text-[12px] text-[#151613] outline-none placeholder:text-[#a0a197] sm:text-[13px]"
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="¿Qué estás buscando?"
                    aria-label="Buscar preguntas y respuestas"
                />

                {search && (
                    <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="ml-2 text-[9px] font-bold text-[#85877e] hover:text-[#151613]"
                    >
                    ✕
                    </button>
                )}
                </div>

                <button
                type="submit"
                className="flex min-h-[54px] items-center justify-center gap-5 bg-[#151613] px-7 text-[10px] font-bold text-[#fffefa] transition hover:bg-[#30312b]"
                >
                Buscar
                <span aria-hidden="true">↗</span>
                </button>
            </form>

            {/* ENCABEZADO DE RESULTADOS */}
            <div className="mb-5 flex items-center justify-between border-b border-[#151613]/15 pb-4">
                <span className="text-[9px] font-bold tracking-[.14em] text-[#85877e]">
                {search.trim() ? "RESULTADOS DE BÚSQUEDA" : "PREGUNTAS Y RESPUESTAS"}
                </span>

                <span className="text-[10px] tabular-nums text-[#85877e]">
                {filteredQuestions.length.toString().padStart(2, "0")} RESULTADOS
                </span>
            </div>

            {/* LISTADO */}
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
                        setOpenQuestion(null);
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
    </main>
  );
}