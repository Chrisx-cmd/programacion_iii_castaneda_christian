let motocicletas = [
    {
        id: 1,
        nombre: 'Honda CB125F',
        categoria: 'urbana',
        estado: 'disponible',
    },
    {
        id: 2,
        nombre: 'Yamaha FZ-S FI',
        categoria: 'deportiva',
        estado: 'reservada',
    },
    {
        id: 3,
        nombre: 'Yamaha XTZ150',
        categoria: 'doble_proposito',
        estado: 'mantenimiento',
    },
];

const formulario = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const categoria = document.getElementById('categoria');
const estado = document.getElementById('estado');
const guardar = document.getElementById('guardar');
const cancelar = document.getElementById('cancelar');
const cantidad = document.getElementById('cantidad');
const contenedor = document.getElementById('contenedor');

function mostrarMotocicletas() {
    contenedor.replaceChildren();

    motocicletas.forEach(function (motocicleta) {
        const tarjeta = document.createElement('article');
        tarjeta.classList.add('tarjeta');

        const titulo = document.createElement('h3');
        titulo.textContent = motocicleta.nombre;

        const parrafoCategoria = document.createElement('p');
        parrafoCategoria.textContent = 'Categoría: ' + motocicleta.categoria;

        const parrafoEstado = document.createElement('p');
        parrafoEstado.textContent = 'Estado: ' + motocicleta.estado;

        const acciones = document.createElement('div');
        acciones.classList.add('acciones');

        const botonEditar = document.createElement('button');
        botonEditar.textContent = 'Editar';
        botonEditar.classList.add('editar');
        botonEditar.type = 'button';
        botonEditar.addEventListener('click', function () {
            editarMotocicleta(motocicleta.id);
        });

        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.classList.add('eliminar');
        botonEliminar.type = 'button';
        botonEliminar.addEventListener('click', function () {
            eliminarMotocicleta(motocicleta.id);
        });

        acciones.append(botonEditar, botonEliminar);
        tarjeta.append(titulo, parrafoCategoria, parrafoEstado, acciones);
        contenedor.appendChild(tarjeta);
    });

    cantidad.textContent = 'Cantidad: ' + motocicletas.length;
}

function eliminarMotocicleta(id) {
    const motocicleta = motocicletas.find(function (item) {
        return item.id === id;
    });

    if (!motocicleta) {
        return;
    }

    const confirmar = confirm('¿Eliminar ' + motocicleta.nombre + '?');
    if (!confirmar) {
        return;
    }

    motocicletas = motocicletas.filter(function (item) {
        return item.id !== id;
    });
    mostrarMotocicletas();
}

let idEditando = null;

function editarMotocicleta(id) {
    const motocicleta = motocicletas.find(function (item) {
        return item.id === id;
    });

    if (!motocicleta) {
        return;
    }

    nombre.value = motocicleta.nombre;
    categoria.value = motocicleta.categoria;
    estado.value = motocicleta.estado;
    idEditando = id;
    guardar.textContent = 'Editar';
    cancelar.hidden = false;
    nombre.focus();
}

let siguienteId = 4;

formulario.addEventListener('submit', function (event) {
    event.preventDefault();

    const nombreMotocicleta = nombre.value.trim();
    if (!nombreMotocicleta) {
        alert('Ingresa el nombre del modelo');
        nombre.focus();
        return;
    }

    const categoriaMotocicleta = categoria.value;
    const estadoMotocicleta = estado.value;

    if (idEditando === null) {
        const nuevaMotocicleta = {
            id: siguienteId,
            nombre: nombreMotocicleta,
            categoria: categoriaMotocicleta,
            estado: estadoMotocicleta,
        };
        siguienteId++;
        motocicletas.push(nuevaMotocicleta);
    } else {
        const motocicleta = motocicletas.find(function (item) {
            return item.id === idEditando;
        });

        if (motocicleta) {
            motocicleta.nombre = nombreMotocicleta;
            motocicleta.categoria = categoriaMotocicleta;
            motocicleta.estado = estadoMotocicleta;
        }
    }

    mostrarMotocicletas();
    limpiarFormulario();
});

function limpiarFormulario() {
    formulario.reset();
    idEditando = null;
    guardar.textContent = 'Agregar';
    cancelar.hidden = true;
}

cancelar.addEventListener('click', function () {
    limpiarFormulario();
});

mostrarMotocicletas();
