import { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import prisma from '../client'
import { UserPayload } from '../common/types'
import bcrypt from 'bcrypt'

export const getUsers = async (_req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany()

    users.length === 0
      ? res.status(404).send({ error: 'users not found' })
      : res.status(200).send(users)
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const createUser = async (req: Request, res: Response) => {
  let newUser = null

  const saltRounds = 10
  const salt = bcrypt.genSaltSync(saltRounds)
  const hashed = bcrypt.hashSync(req.body.password, salt)

  try {
    newUser = {
      email: req.body.email,
      password: hashed,
    }
    let user = await prisma.user.findUnique({ where: { email: newUser.email } })

    if (user) {
      res.status(208).send({ error: 'The user already exists' })
      return
    }

    user = await prisma.user.create({ data: newUser })

    !user
      ? res.status(401).send({ error: 'Error when creating user' })
      : res.status(201).send(user)
  } catch (error) {
    res.status(500).send({
      error: error,
    })
  }
}

export const connectUser = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  req: Request<object, any, UserPayload>,
  res: Response,
) => {
  try {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({ where: { email: email } })

    if (!user) {
      res.status(204).send(user)
      return
    }

    if (!bcrypt.compareSync(password, user.password)) {
      res.status(400).send({ error: 'Incorrect password' })
      return
    }

    const token = jwt.sign(
      {
        id: user?.id,
        email: email,
      },
      process.env.JWT_SECRET as jwt.Secret,
      { expiresIn: process.env.JWT_EXPIRES_IN } as jwt.SignOptions,
    )

    res.status(200).json({ token, message: 'Connection established' })
  } catch (error) {
    res.status(500).send({ error: error })
  }
}

export const patchUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    if (email === 0 || password === 0)
      res.status(400).send({ error: 'Data not found' })

    const existingUser = await prisma.user.findFirst({
      where: { id: parseInt(req.params.userId) },
    })

    if (existingUser === null) res.status(404).send({ error: 'User not found' })
    else {
      const hash = bcrypt.hashSync(password, 10)
      const updateUser = await prisma.user.update({
        where: { id: parseInt(req.params.userId) },
        data: {
          email,
          password: hash,
        },
      })

      res.status(200).send(updateUser)
    }
  } catch (error) {
    res.status(500).send({
      error: error,
    })
  }
}

export const deleteUser = async (req: Request, res: Response) => {
  try {
    let user = await prisma.user.findUnique({
      where: { id: parseInt(req.params.userId) },
    })

    if (!user) {
      res.status(404).send({ error: "The user doesn't exist" })
      return
    }

    user = await prisma.user.delete({
      where: {
        id: parseInt(req.params.userId),
      },
    })
    res.status(204).send({ error: 'The user has been deleted' })
  } catch (error) {
    res.status(500).send({ error: error })
  }
}
