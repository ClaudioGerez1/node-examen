import promptSync from 'prompt-sync';
import fetch from 'node-fetch';

const prompt = promptSync();
// const prompt = require('prompt-sync')({ sigint: true });


const main = async () => {
  try {
    const nombrePais = prompt('Ingrese el nombre de un país: ');

    if (!nombrePais) {
      console.log('No ingresaste ningún país.');
      return;
    }

    const response = await fetch(`https://restcountries.com/v3.1/name/${nombrePais}`);
    
    if (!response.ok) throw new Error('País no encontrado');

    const data = await response.json();
    const pais = data[0];

    console.log('\n--- Información del país ---');
    console.log(`Nombre: ${pais.name.common}`);
    console.log(`Capital: ${pais.capital ? pais.capital[0] : 'No disponible'}`);
    console.log(`Región: ${pais.region}`);
    console.log(`Población: ${pais.population}`);
  
  } catch (error) {
    console.error('Ocurrió un error:', error.message);
  }
};

main();
