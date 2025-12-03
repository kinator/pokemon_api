import {
  getPokemonCards,
  getPokemonCard,
  createPokemonCard,
  modifyPokemonCard,
  deletePokemonCard,
} from './pokemonCard.controller'
import { verifyJWT, logger } from '../common/middleware'
import { Router } from 'express'

export const pokemonCardRouter = Router()

pokemonCardRouter.get('/pokemon-cards', logger, getPokemonCards)
pokemonCardRouter.get('/pokemon-cards/:pokemonCardId', logger, getPokemonCard)
pokemonCardRouter.post('/pokemon-cards', logger, verifyJWT, createPokemonCard)
pokemonCardRouter.patch(
  '/pokemon-cards/:pokemonCardId',
  logger,
  verifyJWT,
  modifyPokemonCard,
)
pokemonCardRouter.delete(
  '/pokemon-cards/:pokemonCardId',
  logger,
  verifyJWT,
  deletePokemonCard,
)
