const mongoose = require('mongoose');
const fs = require('fs');

mongoose.connect('mongodb://localhost:27017/AP_N3_C1')
    .then(async () => {
        console.log('Conexión Exitosa para Seeder!');
        
        const paisSchema = new mongoose.Schema({
            nombre: String,
            iso2: String,
            iso3: String,
            codigoPais: String,
            nacionalidad: String
        });
        const Pais = mongoose.model('Pais', paisSchema, 'paises');

        const comunaSchema = new mongoose.Schema({
            codigo: String,
            nombre: String,
            region: String
        });
        const Comuna = mongoose.model('Comuna', comunaSchema, 'comunas');

        // Leer paises
        const paisesJS = fs.readFileSync('../frontend/scripts/paises.js', 'utf8');
        const paisesMatch = paisesJS.match(/insertMany\(\[([\s\S]+?)\]\)/);
        if (paisesMatch) {
            const paisesArrayStr = '[' + paisesMatch[1] + ']';
            const paisesArray = eval(paisesArrayStr);
            await Pais.deleteMany({});
            await Pais.insertMany(paisesArray);
            console.log(`Insertados ${paisesArray.length} paises.`);
        }

        // Leer comunas
        const comunasJS = fs.readFileSync('../frontend/scripts/comunas_chile.js', 'utf8');
        const comunasMatch = comunasJS.match(/insertMany\(\[([\s\S]+?)\]\)/);
        if (comunasMatch) {
            const comunasArrayStr = '[' + comunasMatch[1] + ']';
            const comunasArray = eval(comunasArrayStr);
            await Comuna.deleteMany({});
            await Comuna.insertMany(comunasArray);
            console.log(`Insertadas ${comunasArray.length} comunas.`);
        }

        mongoose.connection.close();
    })
    .catch((excepcion) => console.log('No ha sido posible conectarse: ', excepcion));
