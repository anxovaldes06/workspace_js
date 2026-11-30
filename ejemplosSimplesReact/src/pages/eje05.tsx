interface Props {
  color: string;
  size: number;
  active: boolean;
  dimension: number[];
  colorSecundario?: string;
  forma: "cuadrado" | "rectangulo" | "triangulo";
}

function MiComponente({
  color,
  size,
  active,
  dimension,
  colorSecundario,
  forma,
}: Props) {
  return (
    <div>
      <p>Soy un componente de color {color}</p>
      <p>De tamaño {size}</p>
      <p>{active ? "Está activo" : "No está activo"}</p>
      <p>
        Dimensiones: {dimension[0]} x {dimension[1]}
      </p>
      {colorSecundario && <p>Color secundario: {colorSecundario}</p>}
      <p>Forma: {forma}</p>
    </div>
  );
}

export default function Eje05() {
  return (
    <MiComponente
      color="Rojo"
      size={33}
      active={false}
      dimension={[34, 67]}
      forma="rectangulo"
    />
  );
}