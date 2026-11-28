import { Partido } from '../components/Partido'
import FrenteAmplioLogo from '../assets/Logo_Frente_Amplio_España.svg.webp'
import Ada from '../assets/colau.jpg'

const partido = {
  nombre: 'Frente Amplio',
  logo: FrenteAmplioLogo,
  logoAlt: 'Logo de Frente Amplio',
  color: '#fb923c',
  propuestas: [
    {
      tema: 'Vivienda',
      descripcion:
        'Es su eje central; propone crear 1,5 millones de viviendas públicas en alquiler asequible en 12 años, limitar los precios de alquiler en zonas tensionadas, prohibir los desahucios sin alternativa habitacional y expropiar inmuebles a grandes propietarios corporativos.',
    },
    {
      tema: 'Fiscalidad',
      descripcion:
        'Defiende una reforma fiscal progresiva con una tasa del 3 % a patrimonios superiores a 50 millones de euros (Tasa Zucman), un tipo mínimo del 20 % en Sociedades para grandes corporaciones y una rebaja del IRPF para rentas inferiores a 27.000 euros.',
    },
    {
      tema: 'Trabajo',
      descripcion: 'Plantea avanzar hacia la reducción de la jornada laboral a 32 horas semanales.',
    },
  ],
  representante: {
    nombre: 'Ada Colau Ballano',
    imagen: Ada,
    imagenAlt: 'Ada Colau Ballano',
  },
}

export function FA() {
  return <Partido {...partido} />
}