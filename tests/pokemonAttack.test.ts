import request from 'supertest'
import { app } from '../src'
import { prismaMock } from './jest.setup'

describe('PokemonAttack API', () => {
  describe('GET /pokemon-attacks', () => {
    it('should fetch all PokemonAttacks', async () => {
      const mockPokemonAttacks = [
        { id: 1, name: 'morsure', damages: 25, type_id: 1 },
        { id: 2, name: 'noyade', damages: 50, type_id: 3 },
      ]

      prismaMock.pokemonAttack.findMany.mockResolvedValue(mockPokemonAttacks)
      const response = await request(app).get('/pokemon-attacks')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockPokemonAttacks)
    })
  })

  describe('GET /pokemon-attacks/:pokemonAttackId', () => {
    it('should fetch a PokemonAttack by ID', async () => {
      const mockPokemonAttack = {
        id: 1,
        name: 'morsure',
        damages: 25,
        type_id: 1,
      }

      prismaMock.pokemonAttack.findUnique.mockResolvedValue(mockPokemonAttack)
      const response = await request(app).get('/pokemon-attacks/1')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockPokemonAttack)
    })

    it('should return 404 if PokemanAttack is not found', async () => {
      const response = await request(app).get('/pokemon-attacks/-1')
      expect(response.status).toBe(404)
      expect(response.body).toEqual({ error: 'Attack not found' })
    })
  })

  describe('POST /pokemon-attacks', () => {
    it('should create a new PokemonAttack', async () => {
      const mockCreatedPokemonAttack = {
        id: 1,
        name: 'morsure',
        damages: 25,
        type_id: 1,
      }

      prismaMock.pokemonAttack.create.mockResolvedValue(
        mockCreatedPokemonAttack,
      )
      const response = await request(app)
        .post('/pokemon-attacks')
        .auth('mockedToken', { type: 'bearer' })

      expect(response.status).toBe(201)
      expect(response.body).toEqual(mockCreatedPokemonAttack)
    })
  })

  describe('PATCH /pokemon-attacks/:pokemonAttackId', () => {
    it('should update an existing PokemanAttack', async () => {
      const mockUpdatedPokemonAttack = {
        id: 1,
        name: 'morsure',
        damages: 50,
        type_id: 1,
      }

      prismaMock.pokemonAttack.update.mockResolvedValue(
        mockUpdatedPokemonAttack,
      )
      const response = await request(app)
        .patch('/pokemon-attacks/1')
        .auth('mockedToken', { type: 'bearer' })

      expect(response.status).toBe(202)
      expect(response.body).toEqual(mockUpdatedPokemonAttack)
    })
  })

  describe('DELETE /pokemon-attacks/:pokemonAttackId', () => {
    it('should delete a PokemonAttack', async () => {
      const response = await request(app)
        .delete('/pokemon-attacks/1')
        .auth('mockedToken', { type: 'bearer' })

      expect(response.status).toBe(204)
    })
  })
})
