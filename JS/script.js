

function returnResponse (response){
    return response.json()

}
function itemFor(item, index)

{
const pokemonId = index + 1;

const  loadPokemon = document.getElementById("poke-list")

const line = document.createElement("li")

const imagePokemon = document.createElement("img")
imagePokemon.width =300
imagePokemon.height = 300

// Substitua o que está na linha 20 por isso:
imagePokemon.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

const idPokemon = document.createElement("span")
idPokemon.classList.add("poke-id");
idPokemon.innerHTML = `#${pokemonId.toString().padStart(3, '0')}`;

const namePokemon  = document.createElement("p")
namePokemon.classList.add("poke-name");
namePokemon.innerHTML = item.name //item.url

line.appendChild(imagePokemon)
line.appendChild(namePokemon)
line.appendChild(idPokemon)

loadPokemon.appendChild(line) 

}

function jsonResponse (json){

    //console.log(json.results)
    json.results.forEach(itemFor)


}

function loadPokemonList(){

fetch("https://pokeapi.co/api/v2/pokemon?offset=0&limit=151")
.then(returnResponse)
.then(jsonResponse)
console.log("oi")

}
loadPokemonList();
