window.onload = function () {
    obtenerUsuarios();
};

async function obtenerUsuarios() {
    try {
        const respuesta = await fetch('http://localhost:3000/usuarios');
        const usuarios = await respuesta.json();

        console.log(usuarios);

        new DataTable('#tablaUsuarios',{
            language: { url: 'https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json' },
            data: usuarios,
            columns:[
                {data:'nombre'},
                {data:'correo'},
                {data:'rut'},
                {data:'telefono'},
                {data:'nacimiento'},
                {data:'genero'},
                {data:'nacionalidad'}
            ]
        });
    } catch (error) {
        console.log('Error: ', error);
    }
};