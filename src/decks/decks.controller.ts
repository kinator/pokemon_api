import { Request, Response } from 'express'
import has from 'lodash'
import prisma from '../client'
import jwt from 'jsonwebtoken'

export const getDecks = async (_req: Request, res: Response) => {
  try {
    const decks = await prisma.deck.findMany()

    decks.length === 0
      ? res.status(404).send({ error: 'Decks not found' })
      : res.status(200).send(decks)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const getDeck = async (req: Request, res: Response) => {
  try {
    const deckCards = await prisma.deck.findUnique({
      where: { id: parseInt(req.params.deckId) },
      include: { cards: true },
    })

    if (!deckCards) {
      res.status(404).send({ error: 'Deck not found' })
      return
    }

    res.status(200).send(deckCards)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const createDeck = async (req: Request, res: Response) => {
  let newDeck = null
  let userId

  let attack = await prisma.deck.findUnique({ where: { name: req.body.name } })
  if (attack !== null) {
    res.status(208).send({ error: 'The deck already exists' })
    return
  }

  const authHeader = req.headers.authorization
  if (authHeader) {
    const token = authHeader.split(' ')[1] // On récupère le token
    const decodedToken = jwt.verify(
      token,
      process.env.JWT_SECRET as jwt.Secret,
    ) as {
      id: number
    }
    userId = decodedToken.id
  }
  console.log(userId)
  try {
    if (userId !== attack!['owner']) {
      res.status(405).send({ error: 'You are not the creator of this deck' })
      return
    }

    const pokemons = await prisma.pokemonCard.findMany({
      select: { id: true },
      where: { id: { in: req.body.cards } },
    })

    newDeck = {
      name: req.body.name,
      owner: userId!,
      cards: {
        connect: pokemons.map((pokemonCard) => ({ id: pokemonCard.id })),
      },
    }

    attack = await prisma.deck.create({ data: newDeck })
    res.status(201).send(attack)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const modifyDeck = async (req: Request, res: Response) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const changes: any = {}

  const exists = await prisma.deck.findUnique({
    where: { id: parseInt(req.params.deckId) },
  })
  if (exists === null) {
    res.status(404).send({ result: "The deck doesn't exist" })
    return
  }

  const filters = has.keys(exists)

  try {
    let pass: number = 1
    Object.entries(req.body).forEach(([key, value]) => {
      if (value) {
        filters.forEach((filter) => {
          if (key === filter && key !== 'id' && key !== 'owner') {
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

    const deck = await prisma.deck.update({
      where: { id: parseInt(req.params.deckId) },
      data: changes,
    })
    res.status(202).send(deck)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const deleteDeck = async (req: Request, res: Response) => {
  try {
    let deck = await prisma.deck.findUnique({
      where: { id: parseInt(req.params.deckId) },
    })

    if (deck === null) {
      res.status(404).send({ error: "The deck doesn't exist" })
      return
    }
    deck = await prisma.deck.delete({
      where: {
        id: parseInt(req.params.deckId),
      },
    })
    res.status(204).send({ message: 'The deck has been deleted' })
  } catch (error) {
    res.status(500).send({ error: error })
  }
}
