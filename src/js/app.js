document.addEventListener('DOMContentLoaded', () => {
    
    navegacionFija();
    crearGaleria();
    resaltarEnlace();
    scrollNav();
});

function navegacionFija(){

    const header = document.querySelector('.header');
    const sobreFestival = document.querySelector('.sobre-festival');

    document.addEventListener('scroll', () => {
        // sobreFestival.getBoundingClientRect().bottom obtiene las coordenadas de donde esta ubicado el elemento
        if(sobreFestival.getBoundingClientRect().bottom > 1){
            header.classList.remove('fixed');
        } else{
            header.classList.add('fixed');
        }

    })
}

function crearGaleria(){
    const CANTIDAD_IMAGENES = 16;
    const galeria = document.querySelector('.galeria-imagenes');

    for(let i = 1; i <= CANTIDAD_IMAGENES; i++){
        const imagen = document.createElement('PICTURE')
        imagen.innerHTML = `
            <source srcset="build/img/gallery/thumb/${i}.avif" type="image/avif">
            <source srcset="build/img/gallery/thumb/${i}.webp" type="image/webp">
            <img loading="lazy" width="200" height="300" src="build/img/gallery/thumb/${i}.jpg" alt="imagen galeria">
        `;
        imagen.onclick = function(){
            mostrarImagen(i);
        }

        galeria.appendChild(imagen);
    }
}

function mostrarImagen(i){

    const imagen = document.createElement('PICTURE')
    imagen.innerHTML = `
        <source srcset="build/img/gallery/full/${i}.avif" type="image/avif">
        <source srcset="build/img/gallery/full/${i}.webp" type="image/webp">
        <img loading="lazy" width="200" height="300" src="build/img/gallery/full/${i}.jpg" alt="imagen galeria">
    `;

    // Generar Modal
    const modal = document.createElement('DIV');
    modal.classList = 'modal';
    modal.onclick = function () {
        cerrarModal()
    }

    // Cerrar Modal Boton
    const cerrarModalBoton = document.createElement('BUTTON');
    cerrarModalBoton.textContent = 'X';
    cerrarModalBoton.classList.add('btn-cerrar');
    cerrarModalBoton.onclick = function(){
        cerrarModal()
    }

    modal.appendChild(imagen);
    modal.appendChild(cerrarModalBoton);


    const body = document.querySelector('body');
    body.appendChild(modal)
    body.classList.add('overflow-hidden');


    
}

function cerrarModal(){
    const modal = document.querySelector('.modal');
    modal.classList.add('fade-out')
   
    setTimeout(() => {
        const body = document.querySelector('body');
        body.classList.remove('overflow-hidden');
        modal?.remove()
    }, 500);
}

function resaltarEnlace(){

    document.addEventListener('scroll', () => {

        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navegacion-principal a');
        
        let actual = '';
        sections.forEach( section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if ( window.scrollY >= (sectionTop - sectionHeight / 3) ){
                actual = section.id;
            }
        })

        navLinks.forEach( link  => {

            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + actual){
                link.classList.add('active');
            }
        })

    })

}

function scrollNav(){
    const navLinks = document.querySelectorAll('.navegacion-principal a');

    navLinks.forEach( link  => {
        link.addEventListener('click', e => {
            e.preventDefault();

            const sectionScroll = e.target.getAttribute('href'); // Obtenemos el enlace 
            const section = document.querySelector(sectionScroll); // Selecionamos la section con ese enlace

            section.scrollIntoView({behavior : 'smooth'}); // Hace el comportamiento del scroll
        })
    })
}