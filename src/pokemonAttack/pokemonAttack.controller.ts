import { Request, Response } from 'express'
import has from 'lodash'
import prisma from '../client'

export const getPokemonAttacks = async (_req: Request, res: Response) => {
  try {
    const attacks = await prisma.pokemonAttack.findMany()

    attacks.length === 0
      ? res.status(404).send({ error: 'Attacks not found' })
      : res.status(200).send(attacks)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const getPokemonAttack = async (req: Request, res: Response) => {
  try {
    const attack = await prisma.pokemonAttack.findUnique({
      where: { id: parseInt(req.params.pokemonAttackId) },
    })

    !attack
      ? res.status(404).send({ error: 'Attack not found' })
      : res.status(200).send(attack)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const createPokemonAttack = async (req: Request, res: Response) => {
  let newAttack = null
  try {
    newAttack = {
      name: req.body.name,
      damages: req.body.damages,
      type_id: req.body.type_id || req.body.typeId,
    }

    const attack = await prisma.pokemonAttack.create({ data: newAttack })

    !attack
      ? res.status(208).send({ error: 'The attack already exists' })
      : res.status(201).send(attack)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const modifyPokemonAttack = async (req: Request, res: Response) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const changes: any = {}

  const exists = await prisma.pokemonAttack.findUnique({
    where: { id: parseInt(req.params.pokemonAttackId) },
  })
  if (exists === null) {
    res.status(404).send({ result: "The attack doesn't exist" })
    return
  }

  const filters = has.keys(exists)

  try {
    let pass: number = 1
    Object.entries(req.body).forEach(([key, value]) => {
      if (value) {
        filters.forEach((filter) => {
          if (key === filter && key !== 'id') {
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

    const attack = await prisma.pokemonAttack.update({
      where: { id: parseInt(req.params.pokemonAttackId) },
      data: changes,
    })
    res.status(202).send(attack)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const deletePokemonAttack = async (req: Request, res: Response) => {
  try {
    let attack = await prisma.pokemonAttack.findUnique({
      where: { id: parseInt(req.params.pokemonAttackId) },
    })

    if (attack === null) {
      res.status(404).send({ error: "The attack doesn't exist" })
      return
    }

    attack = await prisma.pokemonAttack.delete({
      where: {
        id: parseInt(req.params.pokemonAttackId),
      },
    })
    res.status(204).send({ message: 'The attack has been deleted' })
  } catch (error) {
    res.status(500).send({ error: error })
  }
}
