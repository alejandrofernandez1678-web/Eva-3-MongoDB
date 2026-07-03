window.onload = function () {
    obtenerUsuarios();
    obtenerPedidos();
};

async function obtenerUsuarios() {
    try {
        const respuesta = await fetch('http://localhost:3000/usuarios');
        const usuarios = await respuesta.json();

        const selectUsuario = document.getElementById('selectUsuario');
        selectUsuario.innerHTML = '<option value="" selected>Seleccione un usuario...</option>';
        
        usuarios.forEach((usuario) => {
            const opcion = document.createElement('option');
            opcion.value = usuario._id;
            opcion.textContent = `${usuario.nombre} (${usuario.rut})`;
            selectUsuario.appendChild(opcion);
        });
    } catch (error) {
        console.log('Error al obtener usuarios: ', error);
    }
}

async function guardarPedido() {
    const formulario = document.getElementById('registroPedido');
    if (!formulario.checkValidity()) {
        alert('Por favor, complete todos los campos obligatorios.');
        return;
    }

    const datosFormulario = new FormData(formulario);
    const data = Object.fromEntries(datosFormulario.entries());

    try {
        const respuesta = await fetch('http://localhost:3000/pedidos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const info = await respuesta.json();
        console.log('Pedido almacenado: ', info);
        if (respuesta.ok) {
            alert('Pedido registrado con éxito.');
            formulario.reset();
            // Recargar la tabla
            $('#tablaPedidos').DataTable().destroy();
            obtenerPedidos();
        } else {
            alert('Error al registrar pedido: ' + info.mensaje);
        }
    } catch (error) {
        console.log('Error al guardar el pedido: ', error);
    }
}

async function obtenerPedidos() {
    try {
        const respuesta = await fetch('http://localhost:3000/pedidos');
        
        let pedidos = [];
        if (respuesta.ok) {
            pedidos = await respuesta.json();
        }

        new DataTable('#tablaPedidos', {
            language: { url: 'https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json' },
            data: pedidos,
            columns: [
                { data: 'codigo' },
                { data: 'descripcion' },
                { 
                    data: 'fecha',
                    render: function (data) {
                        if (!data) return '';
                        return new Date(data).toLocaleDateString();
                    }
                },
                { data: 'estado' },
                { 
                    data: 'datosUsuario',
                    render: function (data) {
                        return (data && data.length > 0) ? data[0].nombre : 'N/A';
                    }
                },
                { 
                    data: 'datosUsuario',
                    render: function (data) {
                        return (data && data.length > 0) ? data[0].rut : 'N/A';
                    }
                }
            ]
        });
    } catch (error) {
        console.log('Error al obtener pedidos: ', error);
        // Inicializar tabla vacía si hay error o no hay datos
        new DataTable('#tablaPedidos', { data: [] });
    }
}
