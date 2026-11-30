interface Props {
  nombre: string;
}

function Saluda1({ nombre }: Props) {
  return <div>Hola1, {nombre}</div>;
}

const Saluda2 = ({ nombre }: Props) => {
  return <div>Hola2, {nombre}</div>;
};

export default function eje02() {
  return (
    <>
      <Saluda1 nombre="Ana" />
      <Saluda2 nombre="Rosa" />
    </>
  );
}