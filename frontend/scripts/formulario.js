window.onload = function () {
    obtenerPaises();
    obtenerComunas();

    // Restringir la fecha máxima al día actual
    const fechaNac = document.getElementById('inputFechaNac');
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, '0');
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const anio = hoy.getFullYear();
    fechaNac.max = `${anio}-${mes}-${dia}`;
    
    // Deshabilitar comunas por defecto
    const selectComuna = document.getElementById('selectComuna');
    selectComuna.disabled = true;
};

function validarFormulario() {
    let nombre = document.getElementById('inputNombre');
    let correo = document.getElementById('inputCorreo');
    let rut = document.getElementById('inputRut');
    let telefono = document.getElementById('inputTelefono');
    let contrasena = document.getElementById('inputContrasena');
    let repContrasena = document.getElementById('inputRepetirContrasena');
    let fechaNacimiento = document.getElementById('inputFechaNac');
    let genero = document.getElementById('selectGenero');
    let pais = document.getElementById('selectPais');
    let comuna = document.getElementById('selectComuna');
    let calle = document.getElementById('inputCalle');
    let formularioValido = true;

    if (!validarCampo(nombre)) {
        formularioValido = false;
    }

    if (!validarEmail(correo)) {
        formularioValido = false;
    }

    if (!validarRut(rut)) {
        formularioValido = false;
    }

    if (telefono.value !== '' && !validarCampo(telefono)) {
        formularioValido = false;
    } else if (telefono.value === '') {
        telefono.classList.remove('is-invalid', 'alerta');
        telefono.classList.add('is-valid');
    }

    if (!validarContrasena(contrasena)) {
        formularioValido = false
    }

    if (!validarRepetirContrasena(repContrasena, contrasena)) {
        formularioValido = false
    }

    if (!validarFechaNacimiento(fechaNacimiento)) {
        formularioValido = false
    }

    if (!validarCampo(genero)) {
        formularioValido = false
    }

    if (!validarCampo(pais)) {
        formularioValido = false
    }

    if (pais.value === 'CL') {
        if (!validarCampo(comuna)) {
            formularioValido = false;
        }
    }

    if (!validarCampo(calle)) {
        formularioValido = false
    }

    if (formularioValido) {
        alert('Datos ingresados correctamente, enviado al servidor...');

        const formulario = document.getElementById('registroUsuario');
        const datosFormulario = new FormData(formulario);

        const direccion = {
            comuna: datosFormulario.get('comuna'),
            calle: datosFormulario.get('calle'),
            numero: datosFormulario.get('numero'),
            departamento: datosFormulario.get('departamento')
        }
        datosFormulario.set('direccion', JSON.stringify(direccion));

        const data = Object.fromEntries(datosFormulario.entries());

        const enviarDatos = async () => {
            try {
                const respuesta = await fetch('http://localhost:3000/guardarUsuario', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                const info = await respuesta.json();
                console.log('Datos correctamente almacenados: ', info);
                if (respuesta.ok) {
                    formulario.reset();
                    window.location.href = './inicio.html';
                }
            }
            catch (error) {
                console.log('Error al guardar los datos: ', error);
            }
        }
        enviarDatos();
    } else {
        alert('Complete todos los datos antes de enviar el formulario.')
    }
}

function validarCampo(campo) {
    if (campo.value == '') {
        campo.classList.add('is-invalid', 'alerta');
        return false
    } else {
        campo.classList.remove('is-invalid', 'alerta');
        campo.classList.add('is-valid');
        return true
    }
}

function validarFechaNacimiento(campo) {
    if (validarCampo(campo)) {
        const fechaIngresada = new Date(campo.value);
        const hoy = new Date();
        // Ajustar la hora a cero para comparar solo fechas
        hoy.setHours(0,0,0,0);
        
        // Agregar ajuste por zona horaria a la fecha ingresada para evitar que sea el día anterior en UTC
        const fechaIngresadaLocal = new Date(fechaIngresada.getTime() + Math.abs(fechaIngresada.getTimezoneOffset() * 60000));
        
        if (fechaIngresadaLocal >= hoy) {
            campo.classList.add('is-invalid', 'alerta');
            return false;
        } else {
            campo.classList.remove('is-invalid', 'alerta');
            campo.classList.add('is-valid');
            return true;
        }
    }
    return false;
}

function manejarCambioPais(campo) {
    validarCampo(campo);
    const comuna = document.getElementById('selectComuna');
    if (campo.value === 'CL') {
        comuna.disabled = false;
    } else {
        comuna.disabled = true;
        comuna.value = '';
        comuna.classList.remove('is-invalid', 'alerta');
        comuna.classList.remove('is-valid');
    }
}

function validarEmail(campo) {
    if (validarCampo(campo)) {
        const regexEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
        if (!regexEmail.test(campo.value)) {
            campo.classList.add('is-invalid', 'alerta');
            return false
        } else {
            campo.classList.remove('is-invalid', 'alerta');
            campo.classList.add('is-valid');
            return true
        }
    }
};

function validarContrasena(campo) {
    if (validarCampo(campo)) {
        const regexContrasena = /^.{6,}$/; // Al menos 6 caracteres (letras, números, símbolos)
        if (regexContrasena.test(campo.value)) {
            campo.classList.remove('is-invalid', 'alerta');
            campo.classList.add('is-valid');
            return true
        } else {
            campo.classList.add('is-invalid', 'alerta');
            return false
        }
    }
}

function validarRepetirContrasena(campo, campo2) {
    if (validarCampo(campo)) {
        if (campo.value === campo2.value && validarContrasena(campo2)) {
            campo.classList.remove('is-invalid', 'alerta');
            campo.classList.add('is-valid');
            return true
        } else { 
            campo.classList.add('is-invalid', 'alerta'); 
            return false 
        }
    }
}

function validarRut(campo) {
    if (validarCampo(campo)) {
        var valor = campo.value.replace('.', '');
        valor = valor.replace('-', '');

        cuerpo = valor.slice(0, -1);
        dv = valor.slice(-1).toUpperCase();
        campo.value = cuerpo + '-' + dv

        if (cuerpo.length < 7) { return false; }
        suma = 0;
        multiplo = 2;

        for (i = 1; i <= cuerpo.length; i++) {
            index = multiplo * valor.charAt(cuerpo.length - i);
            suma = suma + index;
            if (multiplo < 7) { multiplo = multiplo + 1; } else { multiplo = 2; }
        }

        dvEsperado = 11 - (suma % 11);

        dv = (dv == 'K') ? 10 : dv;
        dv = (dv == 0) ? 11 : dv;

        if (dvEsperado == dv) {
            campo.classList.remove('is-invalid', 'alerta');
            campo.classList.add('is-valid');
            return true
        } else {
            campo.classList.add('is-invalid', 'alerta');
            return false
        }
    }
};

async function obtenerPaises() {
    try {
        const respuesta = await fetch('http://localhost:3000/paises');
        const paises = await respuesta.json();

        const selectPaises = document.getElementById('selectPais');
        Object.entries(paises).forEach(([key, pais]) => {
            const opcion = document.createElement('option');
            opcion.value = pais.iso2;
            opcion.textContent = pais.nombre;
            selectPaises.appendChild(opcion);
        });
    } catch (error) {
        console.log('Error: ', error);
    }
};

async function obtenerComunas() {
    try {
        const respuesta = await fetch('http://localhost:3000/comunas');
        const comunas = await respuesta.json();

        const selectComunas = document.getElementById('selectComuna');
        Object.entries(comunas).forEach(([key, comuna]) => {
            const opcion = document.createElement('option');
            opcion.value = comuna.codigo;
            opcion.textContent = comuna.nombre;
            selectComunas.appendChild(opcion);
        });
    } catch (error) {
        console.log('Error: ', error);
    }
};