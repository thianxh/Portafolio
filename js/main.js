// Js - Dia 01 

const nombre = "Cristian David Suarez Cardona";
let rol = "Desarrollador de software junior";
let ciudad = "Medellín";
let aniosPractica = 1; 
let disponible = true;
const correo = "suarez.cardona@outlook.com";
const github = "https://github.com/thianxh";
const frase ="Jacaranda";
let sitioWeb = null;
let linkedin = null; 
console.log(`
╔══════════════════════════════════════════════════════════════╗
║                  TARJETA DE PRESENTACIÓN                     ║
╠══════════════════════════════════════════════════════════════╣
  Nombre          : ${nombre}
  Rol             : ${rol}
  Ciudad          : ${ciudad}
  Años práctica   : ${aniosPractica ?? "En progreso"}
  Disponible      : ${disponible ? "Sí" : "No"}
  Correo          : ${correo}
  GitHub          : ${github}
  Sitio web       : ${sitioWeb ?? "En creacion"}
  LinkedIn        : ${linkedin ?? "Aún en construcción"}
  Frase           : "${frase}"
╚══════════════════════════════════════════════════════════════╝
`);

console.log(`
── Tipos de datos (typeof) ─────────────────────────────────────
  nombre        -> ${typeof nombre}
  rol           -> ${typeof rol}
  ciudad        -> ${typeof ciudad}
  aniosPractica -> ${typeof aniosPractica}
  disponible    -> ${typeof disponible}
  correo        -> ${typeof correo}
  github        -> ${typeof github}
  frase         -> ${typeof frase}
  sitioWeb      -> ${typeof sitioWeb} (valor actual: ${sitioWeb})
  linkedin      -> ${typeof linkedin} (valor actual: ${linkedin})
────────────────────────────────────────────────────────────────
`);


// Js Dia 02

const hora = 0
const estoyDisponible = false
const nombreCorreoPrueba = "  "
const correoPrueba = "hola@@gmail.com"
const mensajePrueba = "Lorem "
let reporte = ""

if (hora >= 5 && hora < 12) {
  console.log("Buenos dias")
}else if(hora >= 12 && hora < 19){
  console.log("Buenas tardes")
}else{
  console.log("Buenas noches")
}

console.log(`Cristian ${estoyDisponible ? "Si" : "NO"} esta disponible `)


let arrobas = 0
for (let i = 0; i < correoPrueba.length ; i++) {
  if (correoPrueba[i] === "@") {
    arrobas++;
  }
}

if (!nombreCorreoPrueba.trim()) {
  reporte += "[Error: El nombre no debe estar vacío]\n"
}

if (arrobas !== 1 || !correoPrueba.includes(".")) {
  reporte += "[Error: El correo debe tener un punto (.) y exactamente una arroba (@)]\n"
}

if (mensajePrueba.trim().length < 20) {
  reporte += "[Error: El mensaje debe tener por lo menos 20 caracteres]\n"
}

if (reporte.length === 0) {
  console.info("No se encontraron erroes, felicidades")
}else{
  console.error(reporte)
  console.error("Revisa los errores de consola")
}