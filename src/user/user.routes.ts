import {
  getUsers,
  createUser,
  connectUser,
  deleteUser,
  patchUser,
} from './user.controller'
import { Router } from 'express'

export const userRouter = Router()

userRouter.get('/users', getUsers)
userRouter.post('/users/create', createUser)
userRouter.post('/users/login', connectUser)
userRouter.patch('/users/:userId', patchUser)
userRouter.delete('/users/:userId', deleteUser)
