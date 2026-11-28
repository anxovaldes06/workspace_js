import { Partido } from '../components/Partido'
import PSOE from '../assets/PSOE.png'
import Pedro from '../assets/sanchez.jpg'

const partido = {
  nombre: 'Partido Socialista Obrero Español',
  logo: PSOE,
  logoAlt: 'Logo del Partido Socialista',
  color: '#dc2626',
  propuestas: [
    {
      tema: 'Empleo y salarios',
      descripcion:
        'Propone reducir la jornada laboral a 37,5 horas semanales sin bajada de sueldo (con el objetivo de avanzar hacia las 35 horas) y mantener el Salario Mínimo Interprofesional (SMI) por encima del 60 % del salario medio.',
    },
    {
      tema: 'Vivienda e infraestructura',
      descripcion:
        'Plantea destinar el 1 % del PIB anual a políticas de vivienda y crear un parque público de 100.000 viviendas asequibles.',
    },
    {
      tema: 'Servicios públicos y derechos',
      descripcion:
        'Aboga por blindar las pensiones con el IPC y el derecho al aborto en la Constitución, universalizar la educación pública de 0 a 3 años y reforzar la sanidad pública (con atención psicológica gratuita en un máximo de 30 días).',
    },
  ],
  representante: {
    nombre: 'Pedro Sánchez Pérez-Castejón',
    imagen: Pedro,
    imagenAlt: 'Pedro Sánchez Pérez-Castejón',
  },
}

export function PartidoSocialista() {
  return <Partido {...partido} />
}