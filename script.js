/*=========================================
 ALERT AQUA 2.0
 script.js
 PARTE 1
=========================================*/

const loader = document.getElementById("loader");
const loginScreen = document.getElementById("loginScreen");
const app = document.getElementById("app");

const loginBtn = document.getElementById("loginBtn");
const user = document.getElementById("user");
const pass = document.getElementById("pass");
const username = document.getElementById("username");

const litros = document.getElementById("litros");
const estado = document.getElementById("estado");

const theme = document.getElementById("theme");
const darkMode = document.getElementById("darkMode");

/*=============================
LOADER
=============================*/

window.addEventListener("load", () => {

setTimeout(() => {

loader.style.display = "none";

}, 2500);

});

/*=============================
LOGIN
=============================*/

loginBtn.addEventListener("click", () => {

if (user.value.trim() === "") {

alert("Ingresa un usuario");

return;

}

if (pass.value.trim() === "") {

alert("Ingresa una contraseña");

return;

}

username.textContent = user.value;

loginScreen.style.display = "none";

app.style.display = "block";

});

/*=============================
ENTER
=============================*/

pass.addEventListener("keypress", e => {

if (e.key === "Enter") {

loginBtn.click();

}

});

/*=============================
MODO OSCURO
=============================*/

theme.addEventListener("click", () => {

document.body.classList.toggle("dark");

});

darkMode.addEventListener("change", () => {

document.body.classList.toggle("dark");

});

/*=============================
CONSUMO AUTOMÁTICO
=============================*/

let consumo = 325;

setInterval(() => {

let cambio = Math.floor(Math.random() * 8);

consumo += cambio;

litros.textContent = consumo + " L";

}, 5000);

/*=============================
ESTADO DEL SISTEMA
=============================*/

const estados = [

"Normal",

"Sin Fugas",

"Monitoreando",

"Operativo"

];

setInterval(() => {

let random = Math.floor(Math.random() * estados.length);

estado.textContent = estados[random];

}, 7000);

/*=============================
FECHA
=============================*/

function obtenerFecha() {

const fecha = new Date();

return fecha.toLocaleString();

}

console.log("Sistema iniciado:", obtenerFecha());

/*=============================
SONIDO
=============================*/

function beep() {

const audio = new Audio(
"https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
);

audio.play();

}/*=========================================
 AQUA IA
 PARTE 2
=========================================*/

const send = document.getElementById("send");
const question = document.getElementById("question");
const messages = document.getElementById("messages");


function agregarMensaje(texto, tipo){

const div = document.createElement("div");

div.classList.add(tipo);

div.textContent = texto;

messages.appendChild(div);

messages.scrollTop = messages.scrollHeight;

}


/* Respuestas de la IA */

function aquaIA(pregunta){

pregunta = pregunta.toLowerCase();


if(pregunta.includes("hola")){

return "Hola 👋 Soy Aqua IA. Estoy listo para ayudarte con Alert Aqua.";

}


if(pregunta.includes("agua") && pregunta.includes("ahorrar")){

return "Puedes ahorrar agua reparando fugas, cerrando llaves y revisando el consumo diario.";

}


if(pregunta.includes("fuga")){

return "Una fuga puede detectarse comparando el flujo normal del agua con el consumo actual.";

}


if(pregunta.includes("alert aqua")){

return "Alert Aqua es un sistema inteligente que monitorea agua mediante sensores.";

}


if(pregunta.includes("sensor")){

return "Los sensores miden el paso del agua y envían información al sistema.";

}


if(pregunta.includes("consumo")){

return "El consumo actual se registra para encontrar desperdicios y mejorar el ahorro.";

}


if(pregunta.includes("colegio")){

return "Alert Aqua ayuda a colegios a reducir el desperdicio de agua y cuidar el ambiente.";

}


return "No encontré esa información todavía 🤔. Prueba preguntando sobre agua, fugas, sensores o ahorro.";

}



/* Botón enviar */

send.addEventListener("click",()=>{


let texto = question.value.trim();


if(texto === ""){

return;

}


agregarMensaje(texto,"user");


setTimeout(()=>{


let respuesta = aquaIA(texto);


agregarMensaje(respuesta,"bot");


},700);


question.value="";


});



/* Enter para enviar */

question.addEventListener("keypress",(e)=>{


if(e.key==="Enter"){

send.click();

}


});



/*=========================================
 GUARDAR DATOS
=========================================*/


function guardarUsuario(nombre){


localStorage.setItem(

"usuarioAlertAqua",

nombre

);


}



function cargarUsuario(){


let guardado = localStorage.getItem(

"usuarioAlertAqua"

);


if(guardado){

username.textContent = guardado;

}


}



cargarUsuario();



loginBtn.addEventListener("click",()=>{


if(user.value.trim() !== ""){


guardarUsuario(user.value);


}


});/*=========================================
 GRÁFICO DE CONSUMO
 PARTE 3
=========================================*/

const canvas = document.getElementById("graficoConsumo");


if(canvas){

const ctx = canvas.getContext("2d");


new Chart(ctx,{

type:"line",

data:{

labels:[

"Lun",
"Mar",
"Mié",
"Jue",
"Vie",
"Sáb",
"Dom"

],

datasets:[{

label:"Consumo de agua (Litros)",

data:[

450,
520,
390,
610,
480,
350,
420

],

borderWidth:3,

fill:true

}]

},

options:{

responsive:true,

plugins:{

legend:{

display:true

}

}

}

});


}


/*=========================================
 SISTEMA DE FUGAS
=========================================*/


let fugaActiva=false;


function detectarFuga(){


let probabilidad = Math.random();


if(probabilidad < 0.2){


fugaActiva=true;


estado.textContent="⚠ Fuga Detectada";


crearAlerta(
"🚨 Se detectó una posible fuga de agua"
);


beep();


}else{


fugaActiva=false;


estado.textContent="✔ Sin Fugas";


}


}



setInterval(()=>{


detectarFuga();


},15000);



/*=========================================
 ALERTAS
=========================================*/


function crearAlerta(texto){


let contenedor=document.querySelector(".alerts");


if(contenedor){


let nueva=document.createElement("div");


nueva.className="alert";


nueva.innerHTML=

`
<i class="fa-solid fa-triangle-exclamation"></i>
${texto}
`;


contenedor.appendChild(nueva);



guardarAlerta(texto);


}


}



/*=========================================
 HISTORIAL LOCAL
=========================================*/


function guardarAlerta(texto){


let historial =

JSON.parse(

localStorage.getItem("alertasAqua")

) || [];



historial.push({

mensaje:texto,

fecha:new Date().toLocaleString()

});



localStorage.setItem(

"alertasAqua",

JSON.stringify(historial)

);


}



function mostrarHistorial(){


let datos=

JSON.parse(

localStorage.getItem("alertasAqua")

)||[];



console.log(

"Historial Alert Aqua:",

datos

);


}



mostrarHistorial();



/*=========================================
 SIMULACIÓN DE SENSORES
=========================================*/


let sensores=[

"Sensor 1",
"Sensor 2",
"Sensor 3",
"Sensor 4",
"Sensor 5",
"Sensor 6",
"Sensor 7",
"Sensor 8"

];


function revisarSensores(){


sensores.forEach(sensor=>{


console.log(

sensor + " funcionando ✔"

);


});


}



setInterval(()=>{


revisarSensores();


},10000);/*=========================================
 ALERT AQUA 2.0
 PARTE 4
 FUNCIONES AVANZADAS
=========================================*/


/*=========================================
 NOTIFICACIONES
=========================================*/


function pedirNotificaciones(){

if("Notification" in window){

Notification.requestPermission();

}

}


function enviarNotificacion(titulo,mensaje){


if(Notification.permission==="granted"){


new Notification(titulo,{

body:mensaje,

icon:"https://cdn-icons-png.flaticon.com/512/3105/3105807.png"

});


}


}


setTimeout(()=>{

pedirNotificaciones();

},4000);



/*=========================================
 SENSOR INTELIGENTE
=========================================*/


let datosSensor={

flujo:50,

presion:70,

temperatura:25

};



function actualizarSensores(){


datosSensor.flujo =
Math.floor(Math.random()*100);


datosSensor.presion =
Math.floor(Math.random()*100);


datosSensor.temperatura =
20 + Math.floor(Math.random()*10);



console.log(

"Datos sensores:",

datosSensor

);



if(datosSensor.flujo>90){


crearAlerta(
"⚠ Consumo de agua demasiado alto"
);


enviarNotificacion(

"Alert Aqua",

"Se detectó un consumo elevado"

);


}



if(datosSensor.presion<20){


crearAlerta(

"⚠ Baja presión en tuberías"

);


}



}



setInterval(()=>{


actualizarSensores();


},12000);



/*=========================================
 AHORRO DE AGUA
=========================================*/


let ahorro=29;


function calcularAhorro(){


ahorro += Math.floor(Math.random()*2);


if(ahorro>50){

ahorro=50;

}


console.log(

"Ahorro actual:",

ahorro+"%"

);


}



setInterval(()=>{


calcularAhorro();


},20000);



/*=========================================
 BOTONES DE HEADER
=========================================*/


const botonesHeader =
document.querySelectorAll(".headerRight button");


botonesHeader.forEach((boton,index)=>{


boton.addEventListener("click",()=>{


if(index===1){


crearAlerta(

"🔔 Revisando nuevas notificaciones"

);


}


if(index===2){


alert(

"Usuario: "+

(username.textContent)

);


}


});


});



/*=========================================
 MODO APP
=========================================*/


window.addEventListener(

"beforeinstallprompt",

(e)=>{


console.log(

"App lista para instalar"

);


});



/*=========================================
 MENSAJE DE INICIO
=========================================*/


setTimeout(()=>{


console.log(

"💧 Alert Aqua iniciado correctamente"

);


},3000);



/*=========================================
 FIN DEL SISTEMA
=========================================*/