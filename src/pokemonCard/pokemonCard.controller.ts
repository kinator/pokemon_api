import { Request, Response } from 'express'
import has from 'lodash'
import prisma from '../client'

export const getPokemonCards = async (_req: Request, res: Response) => {
  try {
    const cards = await prisma.pokemonCard.findMany()

    cards.length === 0
      ? res.status(404).send({ error: 'PokemonCard not found' })
      : res.status(200).send(cards)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const getPokemonCard = async (req: Request, res: Response) => {
  try {
    const card = await prisma.pokemonCard.findUnique({
      where: { id: parseInt(req.params.pokemonCardId) },
    })

    !card
      ? res.status(404).send({ error: 'PokemonCard not found' })
      : res.status(200).send(card)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const createPokemonCard = async (req: Request, res: Response) => {
  let newPoke = null
  try {
    newPoke = {
      name: req.body.name,
      pokedexId: req.body.pokedexId,
      typeId1: req.body.typeId1,
      typeId2: req.body.typeId2 || null,
      attackId: req.body.attackId,
      typeIdWeakness: req.body.weaknessId || null,
      lifePoints: req.body.lifePoints,
      size: req.body.size || null,
      weight: req.body.weight || null,
      imageUrl:
        req.body.imageUrl ||
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${req.body.pokedexId}.png`,
    }

    const card = await prisma.pokemonCard.create({ data: newPoke })

    !card
      ? res.status(208).send({ error: 'The pokemon already exists' })
      : res.status(201).send(card)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const modifyPokemonCard = async (req: Request, res: Response) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const changes: any = {}

  const exists = await prisma.pokemonCard.findUnique({
    where: { id: parseInt(req.params.pokemonCardId) },
  })
  if (exists === null) {
    res.status(404).send({ result: "The pokemon doesn't exist" })
    return
  }

  const filters = has.keys(exists)

  try {
    let pass: number = 1
    Object.entries(req.body).forEach(([key, value]) => {
      if (value) {
        filters.forEach((filter) => {
          if (
            key === filter &&
            !(key === 'type1' || key === 'type2' || key === 'id')
          ) {
            changes[key] = value
          } else {
            pass = 0
          }
        })
      }
    })

    if (pass === 0) {
      res.status(204).send({ result: "A provided parameter doesn't exist" })
      return
    }

    const card = await prisma.pokemonCard.update({
      where: { id: parseInt(req.params.pokemonCardId) },
      data: changes,
    })
    res.status(202).send(card)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const deletePokemonCard = async (req: Request, res: Response) => {
  try {
    let card = await prisma.pokemonCard.findUnique({
      where: { id: parseInt(req.params.pokemonCardId) },
    })

    if (card === null) {
      res.status(404).send({ error: "The pokemon doesn't exist" })
      return
    }

    card = await prisma.pokemonCard.delete({
      where: {
        id: parseInt(req.params.pokemonCardId),
      },
    })
    res.status(204).send({ message: 'The pokemon has been deleted' })
  } catch (error) {
    res.status(500).send({ error: error })
  }
}
