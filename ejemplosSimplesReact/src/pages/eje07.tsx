interface Props {
  mensaje: string;
  modoDeFormatear: (texto: string) => string;
}

function MiComponente({ mensaje, modoDeFormatear }: Props) {
  return <div>{modoDeFormatear(mensaje)}</div>;
}

export default function Eje07() {
  const todoEnMayusculas = (texto: string) => texto.toUpperCase();
  const todoEnMinusculas = (texto: string) => texto.toLowerCase();
  const soloLaPrimeraEnMayuscula = (texto: string) =>
    texto.charAt(0).toUpperCase() + texto.slice(1);

  return (
    <>
      <MiComponente
        mensaje="Me gusta React"
        modoDeFormatear={todoEnMayusculas}
      />
      <MiComponente
        mensaje="Me gusta React"
        modoDeFormatear={todoEnMinusculas}
      />
      <MiComponente
        mensaje="me gusta React"
        modoDeFormatear={soloLaPrimeraEnMayuscula}
      />
    </>
  );
}
