const boton= document.querySelector('#verificar'); //se llama al boton verificar
const resultado= document.querySelector('#resultado');

boton.addEventListener('click', () =>{
    const cantidad1= parseInt(document.querySelector('#sticker1').value)||0; //parseInt para que se lea como numero
    const cantidad2= parseInt(document.querySelector('#sticker2').value)||0; //  tambien se podria agregar el operador||0, si no se escribe un valor numerico por defecto sera 0
    const cantidad3= parseInt(document.querySelector('#sticker3').value)||0;
    
    const total= cantidad1 + cantidad2 + cantidad3; //se lamma a las constantes cantidad1,2 y3 y se suman
    //console.log("valores:",cantidad1, cantidad2, cantidad3,"total:", total)

if(total === 0){ // si total igual a 0
    resultado.innerHTML = "No llevas stickers"; // innerHTML modifica el resultado, y da el valor asignado
    
}else if (total<= 10){ // de lo contrario si,menor igual
    resultado.innerHTML= "llevas"  + total +  "stickers";
}else {
    resultado.innerHTML= "Llevas demasiados stickers";
}
});
