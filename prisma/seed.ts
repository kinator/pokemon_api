import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  // For PostgreSQL, TRUNCATE is a more efficient way to delete all data
  // and reset the auto-incrementing IDs. The CASCADE option handles
  // foreign key constraints automatically.
  // Note: The table names must match what Prisma generates in the database.
  // These are typically the capitalized model names from your schema.prisma.
  await prisma.$executeRaw`
    TRUNCATE "Type", "PokemonAttack", "PokemonCard", "User", "Deck" RESTART IDENTITY CASCADE;
  `

  await prisma.type.createMany({
    data: [
      { name: 'Normal' },
      { name: 'Fire' },
      { name: 'Water' },
      { name: 'Grass' },
      { name: 'Electric' },
      { name: 'Ice' },
      { name: 'Fighting' },
      { name: 'Poison' },
      { name: 'Ground' },
      { name: 'Flying' },
      { name: 'Psychic' },
      { name: 'Bug' },
      { name: 'Rock' },
      { name: 'Ghost' },
      { name: 'Dragon' },
      { name: 'Dark' },
      { name: 'Steel' },
      { name: 'Fairy' },
    ],
  })

  await prisma.pokemonAttack.createMany({
    data: [
      { name: 'morsure', damages: 25, type_id: 1 },
      { name: 'noyade', damages: 50, type_id: 3 },
    ],
  })

  await prisma.pokemonCard.createMany({
    data: [
      {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId1: 4,
        typeId2: 8,
        typeIdWeakness: 3,
        attackId: 1,
        lifePoints: 45,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
      },
      {
        name: 'Ivysaur',
        pokedexId: 2,
        typeId1: 4,
        typeId2: 8,
        typeIdWeakness: 5,
        attackId: 1,
        lifePoints: 60,
        size: 1.0,
        weight: 13.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png',
      },
      {
        name: 'Venusaur',
        pokedexId: 3,
        typeId1: 4,
        typeId2: 8,
        typeIdWeakness: 1,
        attackId: 1,
        lifePoints: 80,
        size: 2.0,
        weight: 100.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png',
      },
      {
        name: 'Charmander',
        pokedexId: 4,
        typeId1: 2,
        typeIdWeakness: 2,
        attackId: 1,
        lifePoints: 39,
        size: 0.6,
        weight: 8.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
      },
      {
        name: 'Charmeleon',
        pokedexId: 5,
        typeId1: 2,
        typeIdWeakness: 4,
        attackId: 1,
        lifePoints: 58,
        size: 1.1,
        weight: 19.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png',
      },
      {
        name: 'Charizard',
        pokedexId: 6,
        typeId1: 2,
        typeId2: 10,
        typeIdWeakness: 3,
        attackId: 1,
        lifePoints: 78,
        size: 1.7,
        weight: 90.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png',
      },
      {
        name: 'Squirtle',
        pokedexId: 7,
        typeId1: 3,
        typeIdWeakness: 3,
        attackId: 1,
        lifePoints: 44,
        size: 0.5,
        weight: 9.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
      },
      {
        name: 'Wartortle',
        pokedexId: 8,
        typeId1: 3,
        typeIdWeakness: 6,
        attackId: 1,
        lifePoints: 59,
        size: 1.0,
        weight: 22.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png',
      },
      {
        name: 'Blastoise',
        pokedexId: 9,
        typeId1: 3,
        typeIdWeakness: 9,
        attackId: 1,
        lifePoints: 79,
        size: 1.6,
        weight: 85.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png',
      },
      {
        name: 'Caterpie',
        pokedexId: 10,
        typeId1: 12,
        typeIdWeakness: 5,
        attackId: 1,
        lifePoints: 45,
        size: 0.3,
        weight: 2.9,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10.png',
      },
      {
        name: 'Metapod',
        pokedexId: 11,
        typeId1: 12,
        typeIdWeakness: 6,
        attackId: 1,
        lifePoints: 50,
        size: 0.7,
        weight: 9.9,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/11.png',
      },
      {
        name: 'Butterfree',
        pokedexId: 12,
        typeId1: 12,
        typeId2: 10,
        typeIdWeakness: 1,
        attackId: 1,
        lifePoints: 60,
        size: 1.1,
        weight: 32.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/12.png',
      },
      {
        name: 'Weedle',
        pokedexId: 13,
        typeId1: 12,
        typeId2: 8,
        typeIdWeakness: 1,
        attackId: 1,
        lifePoints: 40,
        size: 0.3,
        weight: 3.2,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/13.png',
      },
      {
        name: 'Kakuna',
        pokedexId: 14,
        typeId1: 12,
        typeId2: 8,
        typeIdWeakness: 8,
        attackId: 1,
        lifePoints: 45,
        size: 0.6,
        weight: 10.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/14.png',
      },
      {
        name: 'Beedrill',
        pokedexId: 15,
        typeId1: 12,
        typeId2: 8,
        typeIdWeakness: 9,
        attackId: 1,
        lifePoints: 65,
        size: 1.0,
        weight: 29.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/15.png',
      },
      {
        name: 'Pidgey',
        pokedexId: 16,
        typeId1: 1,
        typeId2: 10,
        typeIdWeakness: 2,
        attackId: 1,
        lifePoints: 40,
        size: 0.3,
        weight: 1.8,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/16.png',
      },
      {
        name: 'Pidgeotto',
        pokedexId: 17,
        typeId1: 1,
        typeId2: 10,
        typeIdWeakness: 3,
        attackId: 1,
        lifePoints: 63,
        size: 1.1,
        weight: 30.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/17.png',
      },
      {
        name: 'Pidgeot',
        pokedexId: 18,
        typeId1: 1,
        typeId2: 10,
        typeIdWeakness: 3,
        attackId: 1,
        lifePoints: 83,
        size: 1.5,
        weight: 39.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/18.png',
      },
      {
        name: 'Rattata',
        pokedexId: 19,
        typeId1: 1,
        typeIdWeakness: 7,
        attackId: 1,
        lifePoints: 30,
        size: 0.3,
        weight: 3.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/19.png',
      },
      {
        name: 'Raticate',
        pokedexId: 20,
        typeId1: 1,
        typeIdWeakness: 7,
        attackId: 1,
        lifePoints: 55,
        size: 0.7,
        weight: 18.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/20.png',
      },
      {
        name: 'Spearow',
        pokedexId: 21,
        typeId1: 1,
        typeId2: 10,
        typeIdWeakness: 3,
        attackId: 1,
        lifePoints: 40,
        size: 0.3,
        weight: 2.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/21.png',
      },
      {
        name: 'Fearow',
        pokedexId: 22,
        typeId1: 1,
        typeId2: 10,
        typeIdWeakness: 10,
        attackId: 1,
        lifePoints: 65,
        size: 1.2,
        weight: 38.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/22.png',
      },
      {
        name: 'Ekans',
        pokedexId: 23,
        typeId1: 8,
        typeIdWeakness: 10,
        attackId: 1,
        lifePoints: 35,
        size: 2.0,
        weight: 6.9,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/23.png',
      },
      {
        name: 'Arbok',
        pokedexId: 24,
        typeId1: 8,
        typeIdWeakness: 4,
        attackId: 1,
        lifePoints: 60,
        size: 3.5,
        weight: 65.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/24.png',
      },
      {
        name: 'Pikachu',
        pokedexId: 25,
        typeId1: 5,
        typeIdWeakness: 8,
        attackId: 1,
        lifePoints: 35,
        size: 0.4,
        weight: 6.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      },
      {
        name: 'Raichu',
        pokedexId: 26,
        typeId1: 5,
        typeIdWeakness: 9,
        attackId: 1,
        lifePoints: 60,
        size: 0.8,
        weight: 30.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png',
      },
      {
        name: 'Sandshrew',
        pokedexId: 27,
        typeId1: 9,
        typeIdWeakness: 11,
        attackId: 1,
        lifePoints: 50,
        size: 0.6,
        weight: 12.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/27.png',
      },
      {
        name: 'Sandslash',
        pokedexId: 28,
        typeId1: 9,
        typeIdWeakness: 1,
        attackId: 1,
        lifePoints: 75,
        size: 1.0,
        weight: 29.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/28.png',
      },
      {
        name: 'Nidoran♀',
        pokedexId: 29,
        typeId1: 8,
        typeIdWeakness: 4,
        attackId: 1,
        lifePoints: 55,
        size: 0.4,
        weight: 7.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/29.png',
      },
      {
        name: 'Nidorina',
        pokedexId: 30,
        typeId1: 8,
        typeIdWeakness: 9,
        attackId: 1,
        lifePoints: 70,
        size: 0.8,
        weight: 20.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/30.png',
      },
      {
        name: 'Nidoqueen',
        pokedexId: 31,
        typeId1: 8,
        typeId2: 9,
        typeIdWeakness: 1,
        attackId: 1,
        lifePoints: 90,
        size: 1.3,
        weight: 60.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/31.png',
      },
      {
        name: 'Nidoran♂',
        pokedexId: 32,
        typeId1: 8,
        typeIdWeakness: 3,
        attackId: 1,
        lifePoints: 46,
        size: 0.5,
        weight: 9.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/32.png',
      },
      {
        name: 'Nidorino',
        pokedexId: 33,
        typeId1: 8,
        typeIdWeakness: 1,
        attackId: 1,
        lifePoints: 61,
        size: 0.9,
        weight: 19.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/33.png',
      },
      {
        name: 'Nidoking',
        pokedexId: 34,
        typeId1: 8,
        typeId2: 9,
        typeIdWeakness: 5,
        attackId: 1,
        lifePoints: 81,
        size: 1.4,
        weight: 62.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/34.png',
      },
      {
        name: 'Clefairy',
        pokedexId: 35,
        typeId1: 18,
        typeIdWeakness: 8,
        attackId: 1,
        lifePoints: 70,
        size: 0.6,
        weight: 7.5,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/35.png',
      },
      {
        name: 'Clefable',
        pokedexId: 36,
        typeId1: 18,
        typeIdWeakness: 4,
        attackId: 1,
        lifePoints: 95,
        size: 1.3,
        weight: 40.0,
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/36.png',
      },
    ],
  })

  const saltRounds = 10
  const salt = bcrypt.genSaltSync(saltRounds)
  const hashed = bcrypt.hashSync('admin', salt)

  await prisma.user.createMany({
    data: [{ email: 'admin@gmail.com', password: hashed }],
  })

  const pokemons = await prisma.pokemonCard.findMany({
    select: { id: true },
    where: { id: { in: [1, 5, 6, 3] } },
  })

  await prisma.deck.create({
    data: {
      name: 'test deck',
      owner: 1,
      cards: {
        connect: pokemons.map((pokemonCard) => ({ id: pokemonCard.id })),
      },
    },
  })

  console.log('Seed completed!')
}

main()
  .catch((e) => {
    throw e
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
