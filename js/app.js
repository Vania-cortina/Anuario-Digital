const clave = "2026";

function validar(){

    const pass =
    document.getElementById("password").value;

    if(pass === clave){

        document.getElementById("login").style.display = "none";

        document.getElementById("contenido").style.display = "block";

        mostrarMes("noviembre");

    }else{

        alert("Contraseña incorrecta");
    }
}

/* CAMBIAR MES */

function mostrarMes(id){

    let secciones =
    document.querySelectorAll(".contenido-mes");

    secciones.forEach(sec=>{

        sec.style.display="none";

    });

    document.getElementById(id).style.display="block";
}

/* LIGHTBOX */

function abrir(src){

    document.getElementById("lightbox").style.display="flex";

    document.getElementById("imagenGrande").src=src;
}

function cerrar(){

    document.getElementById("lightbox").style.display="none";
}

/* ESC */

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        cerrar();
    }

});

/* ENTER EN LOGIN */

window.addEventListener("load", function(){

    const passwordInput =
    document.getElementById("password");

    if(passwordInput){

        passwordInput.addEventListener("keydown", function(event){

            if(event.key === "Enter"){

                validar();
            }

        });

    }

});