const edad: number = 20;

const nombre: string = "Manolo";

const numeros: number[] = [1, 2, 3, 4, 5];

const valor: any = "esto es una frase";

const valorDesconocido: unknown = 20;

function suma(a: number, b: number): number {
  return a + b;
}

console.log(suma(10, 20));

function saludo(): void {
  console.log("Hola");
}
saludo();

const valorNulo: null = null;
const valorIndefinido: undefined = undefined;
//Altura ya es de tipo number por inferencia de tipos
const altura = 100;
console.log(altura);

function restar(a: number, b: number) {
  return a - b;
}
console.log(restar(10, 20));

const clavePrimaria: string | number = "Abc123";
const estadoCivil: "casado" | "soltero" | "viudo" = "soltero";
function saludar(nombre: string, apodo: string) {
  if (apodo) return `Hola ${nombre} ${apodo}`;
  else 
  return `Hola ${nombre}`;
}
console.log(saludar("Billy", "el feo"));
console.log(saludar("paquito"));
console.log(clavePrimaria);
console.log(estadoCivil);
console.log(nombre);
console.log(edad);
console.log(numeros);
console.log(valor);
console.log(valorDesconocido);
console.log(valorNulo);
console.log(valorIndefinido);

/* 
    function error(mensaje:string):never{
    throw new Error(mensaje)
}
    error("Esto es un mensaje")
*/

function isEven(number:number){
    return number % 2 === 0
}

console.log(isEven(5))

function combinar(a:any, b:any){
    if(typeof a === "number" && typeof b === "number")
        return a+b
    if(typeof a === "string" && typeof b === "string" )
        return a + " " + b
}

console.log(combinar(4,5))
console.log(combinar("paco","gonzalez"))

const persona: {nombre:string , edad:number, genero?:string} = {
    nombre : "Juan",
    edad : 20,
    genero : "Fiat 500"
}
// ?  significa opcional

console.log(persona)

interface Mascota {
    nombre: string,
    edad: number,
    especie : "Perro" | "Gato" | "Pajaro",
    raza: string,
    saltar(centimetros:number): void
}

const mascota : Mascota = {
    nombre : "Piston",
    edad : 6,
    especie : "Perro",
    raza : "Palleiro",
    saltar: (centimetros) => console.log("Salto " + centimetros + " cm")
}


mascota.saltar(100)

class Vehiculo{

}


class Moto extends Vehiculo {

    public cilindrada: number
    private marca: string
    protected cantidadGasolina: number

    constructor(marca: string) {
        super()
        this.cilindrada = 125
        this.marca = marca
        this.cantidadGasolina = 0
    }

    public acelerar(): void {
        console.log("Acelerando...")
    }
}

const miMoto = new Moto("Honda")
console.log(miMoto)

interface Volador {
    volar(): void
}

interface Fumador {
    fumar(): void
}

interface Morible {
    morir(): void
}

abstract class Animal implements Morible {
           abstract morir() : void
            
}

class Gaviota extends Animal implements Fumador, Volador {

    volar(): void {
        console.log("vuela, vuela")
    }

    fumar(): void {
        console.log("pasa el porro")
    }

    morir(): void {
        console.log("Sobredosis de empanada de choco")
    }
}

const gaviota = new Gaviota()

gaviota.fumar()

function matar (cosa : Animal){
        console.log("mata la cosa!!!",cosa)
}

matar(new Gaviota)
gaviota.morir()
