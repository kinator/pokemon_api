import request from 'supertest'
import { app } from '../src'
import { prismaMock } from './jest.setup'

describe('PokemonCard API', () => {
  describe('GET /pokemon-cards', () => {
    it('should fetch all PokemonCards', async () => {
      const mockPokemonCards = [
        {
          id: 1,
          name: 'Pikachu',
          pokedexId: 25,
          typeId1: 5,
          typeId2: null,
          typeIdWeakness: null,
          attackId: 2,
          lifePoints: 60,
          size: null,
          weight: null,
          imageUrl: null,
        },
        {
          id: 2,
          name: 'Bulbizarre',
          pokedexId: 1,
          typeId1: 4,
          typeId2: null,
          typeIdWeakness: null,
          attackId: 2,
          lifePoints: 45,
          size: null,
          weight: null,
          imageUrl: null,
        },
      ]

      prismaMock.pokemonCard.findMany.mockResolvedValue(mockPokemonCards)
      const response = await request(app).get('/pokemon-cards')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockPokemonCards)
    })
  })

  describe('GET /pokemon-cards/:pokemonCardId', () => {
    it('should fetch a PokemonCard by ID', async () => {
      const mockPokemonCard = {
        id: 1,
        name: 'Pikachu',
        pokedexId: 25,
        typeId1: 5,
        typeId2: null,
        typeIdWeakness: null,
        attackId: 2,
        lifePoints: 60,
        size: null,
        weight: null,
        imageUrl: null,
      }

      prismaMock.pokemonCard.findUnique.mockResolvedValue(mockPokemonCard)
      const response = await request(app).get('/pokemon-cards/1')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockPokemonCard)
    })

    it('should return 404 if PokemonCard is not found', async () => {
      const response = await request(app).get('/pokemon-cards/2')
      expect(response.status).toBe(404)
      expect(response.body).toEqual({ error: 'PokemonCard not found' })
    })
  })

  describe('POST /pokemon-cards', () => {
    it('should create a new PokemonCard', async () => {
      const createdPokemonCard = {
        id: 2,
        name: 'Bulbizarre',
        pokedexId: 1,
        typeId1: 4,
        typeId2: null,
        typeIdWeakness: null,
        attackId: 2,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
      }

      prismaMock.pokemonCard.create.mockResolvedValue(createdPokemonCard)
      const response = await request(app)
        .post('/pokemon-cards')
        .auth('mockedToken', { type: 'bearer' })

      expect(response.status).toBe(201)
      expect(response.body).toEqual(createdPokemonCard)
    })
  })

  describe('PATCH /pokemon-cards/:pokemonCardId', () => {
    it('should update an existing PokemonCard', async () => {
      const updatedPokemonCard = {
        id: 2,
        name: 'Bulbizarre',
        pokedexId: 3,
        typeId1: 4,
        typeId2: null,
        typeIdWeakness: null,
        attackId: 2,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
      }

      prismaMock.pokemonCard.update.mockResolvedValue(updatedPokemonCard)
      const response = await request(app)
        .patch('/pokemon-cards/2')
        .auth('mockedToken', { type: 'bearer' })

      expect(response.status).toBe(202)
      expect(response.body).toEqual(updatedPokemonCard)
    })
  })

  describe('DELETE /pokemon-cards/:pokemonCardId', () => {
    it('should delete a PokemonCard', async () => {
      const response = await request(app)
        .delete('/pokemon-cards/2')
        .auth('mockedToken', { type: 'bearer' })

      expect(response.status).toBe(204)
    })
  })
})
