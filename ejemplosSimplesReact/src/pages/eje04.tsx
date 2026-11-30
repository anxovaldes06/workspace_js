function MensajeError() {
  return <div>Hay errores</div>;
}

export default function Eje04() {
  const hayErrores = true;

  return <>{hayErrores && <MensajeError />}</>;
}