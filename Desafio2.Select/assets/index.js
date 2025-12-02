const digito1= document.getElementById("digito1");
const digito2= document.getElementById("digito2");
const digito3= document.getElementById("digito3");
const boton= document.querySelector(".ingresar");
const resultado= document.querySelector(".resultado");

boton.addEventListener("click",() => {

const d1=digito1.value;
const d2=digito2.value;
const d3=digito3.value;

const password= d1 + d2 + d3;

if(password === '911') {
    resultado.innerHTML= "Password 1 Corecto";
}else if(password === '714'){
    resultado.innerHTML= "Password 2 Correcto"
}else{
    resultado.innerHTML= "Resultado Incorrecto"
}

});
