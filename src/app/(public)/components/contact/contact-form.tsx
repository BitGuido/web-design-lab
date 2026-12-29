const inputClass =
  "mt-2 h-[52px] w-full border border-[#151613]/15 bg-[#f2f1ed] px-4 text-[12px] text-[#151613] outline-none transition placeholder:text-[#a0a197] focus:border-[#151613] focus:ring-1 focus:ring-[#f5c400]";

const labelClass =
  "text-[10px] font-bold tracking-[.12em] text-[#55574f]";

export default function ContactForm() {
  return (
    <section
      className="bg-[#f2f1ed] px-5 pb-24 pt-12 sm:px-8 sm:pb-28 lg:px-[max(7vw,48px)] lg:pb-[140px] lg:pt-16"
      aria-labelledby="contact-form-title"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        {/* INTRODUCCIÓN */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_.7fr] lg:gap-20">
          <div className="flex flex-col items-start">
            <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.2em] text-[#85877e] sm:text-[10px]">
              <span className="h-0.5 w-[21px] bg-[#f5c400]" />
              VIRTUAL CARS · CONSULTAS
            </p>

            <h2
              id="contact-form-title"
              className="mb-0 mt-6 max-w-[650px] text-[clamp(43px,7vw,72px)] font-medium leading-[.98] tracking-[-.075em]"
            >
              ¿Todavía tenés
              <em className="block font-serif font-normal text-[#85877e]">
                preguntas?
              </em>
            </h2>

            <p className="mb-0 mt-6 max-w-[510px] text-[12px] leading-[2] text-[#73756c] sm:mt-8 sm:text-[13px]">
              Estamos acá para ayudarte. Si necesitás más información sobre
              nuestros vehículos, servicios o cualquier otra consulta,
              escribinos y nuestro equipo se pondrá en contacto con vos.
            </p>
          </div>

          {/* VISUAL SECUNDARIO */}
          <div className="relative mx-auto flex aspect-[1.8] w-full max-w-[510px] items-center justify-center overflow-hidden bg-[#e8e7e1] lg:ml-auto">
            <div className="absolute -right-16 -top-28 h-64 w-64 rounded-full border border-[#151613]/10" />
            <div className="absolute -bottom-36 -left-16 h-72 w-72 rounded-full border border-[#151613]/10" />

            <div className="relative z-[1] flex w-[72%] max-w-[300px] flex-col bg-[#fffefa] p-5 shadow-[0_20px_55px_rgba(21,22,19,.08)] sm:p-6">
              <div className="flex items-center justify-between border-b border-[#151613]/10 pb-4">
                <span className="text-[9px] font-bold tracking-[.15em]">
                  VIRTUAL CARS
                </span>
                <span className="h-2 w-2 rounded-full bg-[#f5c400]" />
              </div>

              <div className="flex flex-col gap-3 py-5">
                <div className="h-2 w-[75%] bg-[#e8e7e1]" />
                <div className="h-2 w-full bg-[#e8e7e1]" />
                <div className="h-2 w-[55%] bg-[#e8e7e1]" />
              </div>

              <div className="flex items-center justify-between border-t border-[#151613]/10 pt-4">
                <span className="text-[8px] font-bold tracking-[.12em] text-[#85877e]">
                  CADA CONSULTA IMPORTA
                </span>
                <span className="grid h-8 w-8 place-items-center bg-[#f5c400] text-[15px]">
                  ↗
                </span>
              </div>
            </div>

            <span className="absolute bottom-4 right-5 text-[8px] font-bold tracking-[.15em] text-[#85877e]">
              ESTAMOS PARA ESCUCHARTE
            </span>
          </div>
        </div>

        {/* FORMULARIO */}
        <div className="mt-14 bg-[#fffefa] p-6 sm:mt-20 sm:p-10 lg:mt-24 lg:p-14">
          <div className="mb-9 flex flex-col justify-between gap-4 border-b border-[#151613]/10 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="mb-0 text-[9px] font-bold tracking-[.18em] text-[#85877e]">
                TU MENSAJE
              </p>
              <h3 className="mb-0 mt-3 text-[27px] font-medium tracking-[-.06em] sm:text-[34px]">
                Contanos qué necesitás.
              </h3>
            </div>

            <span className="text-[10px] text-[#85877e]">
              Los campos marcados con * son obligatorios.
            </span>
          </div>

          <form className="flex flex-col gap-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <label className={labelClass}>
                NOMBRE *
                <input
                  className={inputClass}
                  type="text"
                  name="nombre"
                  placeholder="Tu nombre"
                  autoComplete="given-name"
                  required
                />
              </label>

              <label className={labelClass}>
                APELLIDO *
                <input
                  className={inputClass}
                  type="text"
                  name="apellido"
                  placeholder="Tu apellido"
                  autoComplete="family-name"
                  required
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <label className={labelClass}>
                CORREO ELECTRÓNICO *
                <input
                  className={inputClass}
                  type="email"
                  name="correo"
                  placeholder="nombre@ejemplo.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className={labelClass}>
                MOTIVO DE CONSULTA *
                <select
                  className={`${inputClass} appearance-none`}
                  name="motivo"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Seleccioná un motivo
                  </option>
                  <option value="vehiculos">
                    Consulta sobre un vehículo
                  </option>
                  <option value="venta">
                    Quiero vender mi vehículo
                  </option>
                  <option value="servicios">
                    Consulta sobre servicios
                  </option>
                  <option value="otro">Otro motivo</option>
                </select>
              </label>
            </div>

            <label className={labelClass}>
              MENSAJE *
              <textarea
                className="mt-2 min-h-[170px] w-full resize-y border border-[#151613]/15 bg-[#f2f1ed] px-4 py-4 text-[12px] text-[#151613] outline-none transition placeholder:text-[#a0a197] focus:border-[#151613] focus:ring-1 focus:ring-[#f5c400]"
                name="mensaje"
                placeholder="Escribí tu consulta con el mayor detalle posible..."
                required
              />
            </label>

            <div className="flex flex-col gap-6 border-t border-[#151613]/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="m-0 max-w-[430px] text-[10px] leading-[1.8] text-[#85877e]">
                La información que compartas será utilizada únicamente para
                responder tu consulta y comunicarnos con vos.
              </p>

              <button
                type="button"
                disabled
                className="inline-flex min-h-[52px] w-full cursor-not-allowed items-center justify-center gap-8 bg-[#151613]/60 px-7 text-[11px] font-bold text-[#fffefa]/70 sm:w-auto sm:min-w-[210px]"
              >
                Enviar mensaje
                <span aria-hidden="true">↗</span>
              </button>
            </div>

            <p className="m-0 text-[9px] text-[#a0a197]">
              El envío de mensajes todavía no está habilitado.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}