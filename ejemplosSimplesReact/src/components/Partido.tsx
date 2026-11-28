import type { CSSProperties } from 'react'

export interface PartidoProps {
  nombre: string
  logo: string
  logoAlt: string
  color: string
  propuestas: {
    tema: string
    descripcion: string
  }[]
  representante: {
    nombre: string
    imagen: string
    imagenAlt: string
  }
}

export function Partido({
  nombre,
  logo,
  logoAlt,
  color,
  propuestas,
  representante,
}: PartidoProps) {
  const accentStyle = { color } satisfies CSSProperties

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 flex flex-col items-center gap-5 rounded-2xl bg-white p-6 text-center shadow-md sm:flex-row sm:justify-center sm:text-left">
        <img
          src={logo}
          alt={logoAlt}
          className="h-20 w-20 shrink-0 rounded-xl bg-white object-contain p-2"
        />
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl" style={accentStyle}>
          {nombre}
        </h1>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section aria-labelledby="propuestas-title">
          <h2 id="propuestas-title" className="mb-4 text-2xl font-semibold">
            Propuestas
          </h2>
          <ul className="grid gap-4">
            {propuestas.map(({ tema, descripcion }) => (
              <li key={tema} className="rounded-xl bg-white p-5 shadow-sm">
                <h3 className="mb-2 font-semibold" style={accentStyle}>
                  {tema}
                </h3>
                <p className="text-left leading-relaxed">{descripcion}</p>
              </li>
            ))}
          </ul>
        </section>

        <aside className="self-start rounded-2xl bg-white p-5 text-center shadow-md">
          <h2 className="mb-4 text-xl font-semibold">Representante</h2>
          <img
            src={representante.imagen}
            alt={representante.imagenAlt}
            className="mx-auto mb-4 aspect-[4/5] w-full max-w-xs rounded-xl object-cover object-top"
          />
          <p className="font-semibold" style={accentStyle}>
            {representante.nombre}
          </p>
        </aside>
      </div>
    </main>
  )
}
