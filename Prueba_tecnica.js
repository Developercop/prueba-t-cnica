import React from 'react';
//FrontEnd
function PruebaTecnica(){
    return <h1>Prueba Tecnica </h1>
}
export default PruebaTecnica;

//Backend
const axios =require ('axios'); //Para consumirsela la API se va a utilizar Axios

async function getPokemonData(pokemonNombre) {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonNombre.toLowerCase()}`; //Api a consumirse

try{
        const response = await axios.get(url);
        const pokemon = response.data;

        console.log('ID: ${pokemon.id}');
        console.log('Altura: ${pokemon.height / 10} metros');
        console.log('Peso: ${pokemon.weight  / 10} kilogramos');
        console.log('Tipos:');
        pokemon.types.forEach(typeInfo =>{console.log(typeInfo.type.name)});
            console.log(`Sprite(URL): ${pokemon.sprites.front_default}`);
    } catch (error) {
        if (error.response &&  error.response.status === 404) {
            console.error(`Error:No se encontro el Pokemon llamado '${pokemonNombre}'.`);
        } else{
            console.error('Ocurrio un error al conectar con la API:', error.message);
        }
    }
    
}
getPokemonData('pikachu'); //Llama la funcion para traer a pikachu

