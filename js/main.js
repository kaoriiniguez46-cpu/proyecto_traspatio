const plantas = [
    {
        nombre: "Caléndula",
        descripcion: "Florece todo el año, atrae abejas y mariposas. Resistente, crece en casi cualquier suelo y requiere pocos cuidados.",
        imagen: "img/calendula.jpg"
    },
    {
        nombre: "Lavanda",
        descripcion: "Aroma agradable, atrae polinizadores como mariposas y abejas. Requiere mucho sol y riego moderado.",
        imagen: "img/lavanda.jpg"
    },
    {
        nombre: "Cempasúchil",
        descripcion: "Planta tradicional mexicana, flores coloridas intensas, atrae mariposas. Crece rápido y aleja algunas plagas.",
        imagen: "img/cempasuchil.jpg"
    },
    {
        nombre: "Salvia",
        descripcion: "Flores en espiga muy llamativas, es la favorita de colibríes y abejas. Resistente al calor y sequía.",
        imagen: "img/salvia.jpg"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('lista-plantas');
    
    plantas.forEach(planta => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-planta';
        tarjeta.innerHTML = `
            <img src="${planta.imagen}" alt="${planta.nombre}" loading="lazy">
            <h3>${planta.nombre}</h3>
            <p>${planta.descripcion}</p>
        `;
        contenedor.appendChild(tarjeta);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const nombreInput = document.getElementById('nombre-planta');
    const fechaInput = document.getElementById('fecha-planta');
    const lugarInput = document.getElementById('lugar-planta');
    const obsInput = document.getElementById('obs-planta');
    const btnAgregar = document.getElementById('btn-agregar');
    const listaRegistro = document.getElementById('lista-registro');

    let misPlantas = JSON.parse(localStorage.getItem('registroPlantas')) || [];

    function mostrarRegistro() {
        listaRegistro.innerHTML = '';

        if (misPlantas.length === 0) {
            listaRegistro.innerHTML = '<p class="texto-vacio">Aún no has agregado ninguna planta.</p>';
            return;
        }

        misPlantas.forEach((planta, index) => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta-registro';
            tarjeta.innerHTML = `
                <h4>🌱 ${planta.nombre}</h4>
                <p><strong>Fecha:</strong> ${planta.fecha}</p>
                <p><strong>Ubicación:</strong> ${planta.lugar}</p>
                <p><strong>Notas:</strong> ${planta.obs}</p>
            `;
            listaRegistro.appendChild(tarjeta);
        });
    }

    btnAgregar.addEventListener('click', () => {
        const nombre = nombreInput.value.trim();
        const fecha = fechaInput.value;
        const lugar = lugarInput.value.trim();
        const obs = obsInput.value.trim();

        if (nombre === '' || fecha === '') {
            alert('Por favor llena al menos el nombre y la fecha.');
            return;
        }

        misPlantas.push({ nombre, fecha, lugar, obs });
        
        localStorage.setItem('registroPlantas', JSON.stringify(misPlantas));

        nombreInput.value = '';
        fechaInput.value = '';
        lugarInput.value = '';
        obsInput.value = '';

        mostrarRegistro();
    });

    mostrarRegistro();
});