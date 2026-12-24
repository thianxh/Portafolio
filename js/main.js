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
