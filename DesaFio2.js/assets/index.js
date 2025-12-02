const miImagen = document.querySelector('#imagen');
let bordeActivo= false;

miImagen.addEventListener('click',function() {

    if(bordeActivo === false){
        miImagen.style.border= '2px solid blue';
        bordeActivo= true;
    }else {
        miImagen.style.border= '2px solid transparent';
        bordeActivo= false;
    }  
        
});

