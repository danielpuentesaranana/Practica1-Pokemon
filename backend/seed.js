const mongoose = require("mongoose");
const dotenv = require('dotenv');
const Producto = require("./src/models/Producto");

dotenv.config();

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/poketienda";

console.log("Conectando a MongoDB para el seed...");

mongoose.connect(mongoUri)
  .then(() => console.log('MongoDB conectado para seed'))
  .catch(err => {
      console.error('Error conectando a MongoDB:', err);
      process.exit(1);
  });

const pokemonList = [
  { nombre: 'Pikachu', precio: 250, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' },
  { nombre: 'Charizard', precio: 900, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png' },
  { nombre: 'Bulbasaur', precio: 300, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png' },
  { nombre: 'Squirtle', precio: 320, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png' },
  { nombre: 'Eevee', precio: 400, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png' },
  { nombre: 'Gengar', precio: 750, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png' },
  { nombre: 'Snorlax', precio: 600, activo: false, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png' },
  { nombre: 'Mewtwo', precio: 1500, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png' },
  { nombre: 'Jigglypuff', precio: 200, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png' },
  { nombre: 'Lucario', precio: 850, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png' },
  { nombre: 'Charmander', precio: 350, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png' },
  { nombre: 'Dragonite', precio: 1200, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png' },
  { nombre: 'Gyarados', precio: 800, activo: false, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png' },
  { nombre: 'Umbreon', precio: 550, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/197.png' },
  { nombre: 'Gardevoir', precio: 700, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/282.png' },
  { nombre: 'Blaziken', precio: 820, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/257.png' },
  { nombre: 'Garchomp', precio: 950, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/445.png' },
  { nombre: 'Sylveon', precio: 480, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png' },
  { nombre: 'Rayquaza', precio: 2000, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png' },
  { nombre: 'Absol', precio: 620, activo: false, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/359.png' },
  { nombre: 'Lapras', precio: 680, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png' },
  { nombre: 'Arcanine', precio: 720, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/59.png' },
  { nombre: 'Tyranitar', precio: 1100, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png' },
  { nombre: 'Alakazam', precio: 780, activo: false, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png' },
  { nombre: 'Scizor', precio: 830, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/212.png' },
  { nombre: 'Milotic', precio: 900, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/350.png' },
  { nombre: 'Torterra', precio: 650, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/389.png' },
  { nombre: 'Zoroark', precio: 770, activo: false, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/571.png' },
  { nombre: 'Greninja', precio: 880, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png' },
  { nombre: 'Mimikyu', precio: 500, activo: true, imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/778.png' }
];

async function seed() {
  try {
    const count = await Producto.countDocuments();
    if (count > 0) {
      console.log(`Ya hay ${count} Pokémon en la base de datos. Saltando seed.`);
      process.exit(0);
    }

    await Producto.insertMany(pokemonList);
    console.log(`${pokemonList.length} Pokémon insertados correctamente`);
    process.exit(0);
  } catch (error) {
    console.error("Error durante el seed:", error);
    process.exit(1);
  }
}

seed();