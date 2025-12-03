import request from 'supertest'
import { app } from '../src'
import { prismaMock } from './jest.setup'

describe('deck API', () => {
  describe('GET /decks', () => {
    it('should fetch all decks', async () => {
      const mockDecks = [
        { id: 1, owner: 1, name: 'test1', cards: [1, 5, 3, 9] },
        { id: 2, owner: 1, name: 'test2', cards: [1, 5, 3, 9] },
      ]

      prismaMock.deck.findMany.mockResolvedValue(mockDecks)
      const response = await request(app).get('/decks')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockDecks)
    })
  })

  describe('GET /decks/:deckId', () => {
    it('should fetch a deck by ID', async () => {
      const mockdeck = {
        id: 1,
        owner: 1,
        name: 'test1',
        cards: [1, 5, 3, 9],
      }

      prismaMock.deck.findUnique.mockResolvedValue(mockdeck)
      const response = await request(app).get('/decks/1')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockdeck)
    })

    it('should return 404 if deck is not found', async () => {
      const response = await request(app).get('/decks/-1')
      expect(response.status).toBe(404)
      expect(response.body).toEqual({ error: 'Deck not found' })
    })
  })

  // describe('POST /decks', () => {
  //   it('should create a new deck', async () => {
  //     const mockCreatedDeck = {
  //       id: 1,
  //       owner: 1,
  //       name: 'test1',
  //       cards: [1, 5, 3, 9],
  //     }

  //     prismaMock.deck.create.mockResolvedValue(mockCreatedDeck)
  //     const response = await request(app)
  //       .post('/decks')
  //       .auth('mockedToken', { type: 'bearer' })
  //     expect(response.status).toBe(201)
  //     expect(response.body).toEqual(mockCreatedDeck)
  //   })
  // })

  describe('PATCH /decks/:deckId', () => {
    it('should update an existing deck', async () => {
      const mockUpdatedDeck = {
        id: 1,
        owner: 1,
        name: 'test1',
        cards: [1, 5, 3, 9],
      }

      prismaMock.deck.update.mockResolvedValue(mockUpdatedDeck)
      const response = await request(app)
        .patch('/decks/1')
        .auth('mockedToken', { type: 'bearer' })

      expect(response.status).toBe(202)
      expect(response.body).toEqual(mockUpdatedDeck)
    })
  })

  describe('DELETE /decks/:deckId', () => {
    it('should delete a deck', async () => {
      const response = await request(app)
        .delete('/decks/1')
        .auth('mockedToken', { type: 'bearer' })

      expect(response.status).toBe(204)
    })
  })
})
