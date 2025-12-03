import { Request, Response } from 'express'
import has from 'lodash'
import prisma from '../client'

export const getPokemonTypes = async (_req: Request, res: Response) => {
  try {
    const types = await prisma.type.findMany()

    types.length === 0
      ? res.status(404).send({ error: 'Types not found' })
      : res.status(200).send(types)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const getPokemonType = async (req: Request, res: Response) => {
  try {
    const type = await prisma.type.findUnique({
      where: { id: parseInt(req.params.typeId) },
    })

    !type
      ? res.status(404).send({ error: 'Type not found' })
      : res.status(200).send(type)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const createPokemonType = async (req: Request, res: Response) => {
  let newType = null
  try {
    newType = {
      name: req.body.name,
    }

    const type = await prisma.type.create({ data: newType })

    !type
      ? res.status(208).send({ error: 'The type already exists' })
      : res.status(201).send(type)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const modifyPokemonType = async (req: Request, res: Response) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const changes: any = {}

  const exists = await prisma.type.findUnique({
    where: { id: parseInt(req.params.typeId) },
  })
  if (exists === null) {
    res.status(404).send({ result: "The type doesn't exist" })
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

    const type = await prisma.type.update({
      where: { id: parseInt(req.params.typedId) },
      data: changes,
    })
    res.status(202).send(type)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const deletePokemonType = async (req: Request, res: Response) => {
  try {
    let type = await prisma.type.findUnique({
      where: { id: parseInt(req.params.typeId) },
    })

    if (type === null) {
      res.status(404).send({ error: "The type doesn't exist" })
      return
    }

    type = await prisma.type.delete({
      where: {
        id: parseInt(req.params.typeId),
      },
    })
    res.status(204).send({ message: 'The type has been deleted' })
  } catch (error) {
    res.status(500).send({ error: error })
  }
}
