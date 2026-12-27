const services = [
  {
    number: "01",
    eyebrow: "EL PRIMER PASO",
    title: "Publicamos tu vehículo",
    description:
      "Querés vender tu auto, nosotros te ayudamos. Lo incorporamos a nuestro catálogo para que llegue a personas interesadas en encontrar su próximo vehículo.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <path d="M7 17.5 10.5 10h27L41 17.5" />
        <path d="M5 18h38v22H5z" />
        <path d="M15 26h18M15 32h11" />
        <path d="M24 5v9m-4-5 4-4 4 4" />
      </svg>
    ),
  },
  {
    number: "02",
    eyebrow: "ACOMPAÑAMIENTO",
    title: "Gestionamos la operación",
    description:
      "Nos ocupamos de coordinar el proceso entre las partes, acompañarte en cada etapa y mantener todo organizado hasta concretar la operación.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="18" />
        <path d="M15 24h18M24 15v18" />
        <path d="m18 18 12 12m0-12L18 30" />
      </svg>
    ),
  },
  {
    number: "03",
    eyebrow: "NUESTRO DIFERENCIAL",
    title: "Nos ocupamos de los papeles",
    description:
      "La gestión documental y los trámites forman parte de nuestro servicio. Te acompañamos para que no tengas que resolver todo por tu cuenta.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <path d="M13 5h16l8 8v30H13z" />
        <path d="M29 5v9h8M19 23h12M19 29h12" />
        <path d="m19 36 3 3 7-7" />
      </svg>
    ),
    featured: true,
  },
];

export default function OurWay() {
  return (
    <section
      className="relative overflow-hidden bg-[#e8e7e1] px-5 py-20 sm:px-8 sm:py-24 lg:px-[max(7vw,48px)] lg:py-28"
      aria-labelledby="our-way-title"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-[720px]">
            <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.2em] text-[#77796f] sm:text-[10px]">
              <span className="h-0.5 w-[21px] bg-[#f5c400]" />
              UNA FORMA DIFERENTE DE VENDER
            </p>

            <h2
              id="our-way-title"
              className="mb-0 mt-5 text-[clamp(36px,6vw,62px)] font-medium leading-[1.02] tracking-[-.07em]"
            >
              Más que mostrar autos,{" "}
              <em className="font-serif font-normal text-[#85877e]">
                hacemos que suceda.
              </em>
            </h2>
          </div>

          <p className="mb-1 max-w-[370px] text-[11px] leading-[1.9] text-[#77796f] sm:text-[12px]">
            No somos solamente un catálogo de vehículos. Somos una agencia de
            gestión automotor que te acompaña durante todo el proceso de venta.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className={`group relative flex min-h-[330px] flex-col border p-6 transition duration-300 hover:-translate-y-1 sm:min-h-[365px] sm:p-8 ${
                service.featured
                  ? "border-[#151613] bg-[#151613] text-[#fffefa]"
                  : "border-[#151613]/10 bg-[#f2f1ed] text-[#151613] hover:border-[#151613]/30"
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`grid h-14 w-14 place-items-center ${
                    service.featured
                      ? "bg-[#f5c400] text-[#151613]"
                      : "bg-[#e8e7e1] text-[#55574f]"
                  }`}
                >
                  {service.icon}
                </span>

                <span
                  className={`font-serif text-[30px] leading-none tracking-[-.07em] ${
                    service.featured
                      ? "text-white/30"
                      : "text-[#151613]/20"
                  }`}
                >
                  {service.number}
                </span>
              </div>

              <div className="mt-auto pt-12">
                <p
                  className={`mb-3 text-[8px] font-bold tracking-[.18em] ${
                    service.featured
                      ? "text-[#f5c400]"
                      : "text-[#85877e]"
                  }`}
                >
                  {service.eyebrow}
                </p>

                <h3 className="mb-0 max-w-[290px] text-[25px] font-medium leading-[1.08] tracking-[-.055em] sm:text-[28px]">
                  {service.title}
                </h3>

                <p
                  className={`mb-0 mt-4 max-w-[340px] text-[11px] leading-[1.9] ${
                    service.featured
                      ? "text-white/65"
                      : "text-[#77796f]"
                  }`}
                >
                  {service.description}
                </p>

                <div
                  className={`mt-7 h-px w-full ${
                    service.featured
                      ? "bg-white/20"
                      : "bg-[#151613]/10"
                  }`}
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#151613]/15 pt-6 sm:flex-row sm:items-center">
          <p className="m-0 max-w-[540px] text-[10px] leading-[1.8] text-[#77796f]">
            Vos ponés el vehículo. Nosotros ponemos la gestión, el
            acompañamiento y la experiencia.
          </p>

          <a
            href="#contacto"
            className="inline-flex items-center gap-5 text-[10px] font-bold text-[#151613] transition hover:gap-7"
          >
            Conocé cómo trabajamos
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}