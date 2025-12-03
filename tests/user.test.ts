import request from 'supertest'
import { app } from '../src'
import { prismaMock } from './jest.setup'

describe('User API', () => {
  describe('POST /users', () => {
    it('should create a new user', async () => {
      const createdUser = {
        id: 1,
        email: 'admin@gmail.com',
        password: 'truePassword',
      }

      prismaMock.user.create.mockResolvedValue(createdUser)
      const response = await request(app)
        .post('/users/create')
        .send({ password: createdUser.password })

      expect(response.status).toBe(201)
      expect(response.body).toEqual(createdUser)
    })
  })

  describe('POST /login', () => {
    it('should login a user and return a token', async () => {
      const user = { id: 1, email: 'admin@gmail.com', password: 'truePassword' }
      const token = 'mockedToken'

      prismaMock.user.findUnique.mockResolvedValue(user)
      const response = await request(app)
        .post('/users/login')
        .send({ email: user.email, password: user.password })

      expect(response.status).toBe(200)
      expect(response.body).toEqual({
        token,
        message: 'Connection established',
      })
    })
  })
})
