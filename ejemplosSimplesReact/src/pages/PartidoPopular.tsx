import { Partido } from '../components/Partido'
import PP from '../assets/PP.png'
import Alberto from '../assets/feijoo.jpg'

const partido = {
  nombre: 'El Partido Popular',
  logo: PP,
  logoAlt: 'Logo del Partido Popular',
  color: '#0284c7',
  propuestas: [
    {
      tema: 'Economía e impuestos',
      descripcion: 'El Partido Popular propone una bajada generalizada de impuestos para impulsar la economía.',
    },
    {
      tema: 'Vivienda e infraestructura',
      descripcion:
        'Plantean construir un millón de viviendas y ejecutar un plan de infraestructuras de más de 300.000 millones de euros a 15 años.',
    },
    {
      tema: 'Sanidad, educación e inmigración',
      descripcion:
        'Defiende incorporar al menos 4.500 médicos a Atención Primaria, implantar una prueba de acceso a la Universidad, conocida como EBAU, común para toda España; y también endurecer la política migratoria.',
    },
  ],
  representante: {
    nombre: 'Alberto Núñez Feijóo',
    imagen: Alberto,
    imagenAlt: 'Alberto Núñez Feijóo',
  },
}

export function PartidoPopular() {
  return <Partido {...partido} />
}