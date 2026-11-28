import { Partido } from '../components/Partido'
import VoxLogo from '../assets/Vox.webp'
import Abascal from '../assets/Abascal.jpg'

const partido = {
  nombre: 'Vox',
  logo: VoxLogo,
  logoAlt: 'Logo de Vox',
  color: '#16a34a',
  propuestas: [
    {
      tema: 'Inmigración y fronteras',
      descripcion:
        'Propone la deportación de inmigrantes en situación irregular, la "remigración", el refuerzo y militarización de las fronteras de Ceuta y Melilla, y la "prioridad nacional" para los españoles en el acceso a las ayudas sociales.',
    },
    {
      tema: 'Economía, impuestos y Administración',
      descripcion:
        'Defiende una rebaja masiva de impuestos, la desregulación económica y reducir el tamaño de la Administración eliminando subvenciones a partidos, sindicatos y ONGs.',
    },
    {
      tema: 'Energía y vivienda',
      descripcion:
        'Propone recuperar el plan de energía nuclear alargando la vida de las centrales, derogar la Ley de Vivienda y liberalizar el suelo para construir más.',
    },
  ],
  representante: {
    nombre: 'Santiago Abascal Conde',
    imagen: Abascal,
    imagenAlt: 'Santiago Abascal Conde',
  },
}

export function Vox1() {
  return <Partido {...partido} />
}