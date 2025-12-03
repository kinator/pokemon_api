import {
  getPokemonTypes,
  getPokemonType,
  createPokemonType,
  modifyPokemonType,
  deletePokemonType,
} from './pokemonType.controller'
import { verifyJWT, logger } from '../common/middleware'
import { Router } from 'express'

export const pokemonTypeRouter = Router()

pokemonTypeRouter.get('/pokemon-types', logger, getPokemonTypes)
pokemonTypeRouter.get('/pokemon-types/:typeId', logger, getPokemonType)
pokemonTypeRouter.post('/pokemon-types', logger, verifyJWT, createPokemonType)
pokemonTypeRouter.patch(
  '/pokemon-types/:typeId',
  logger,
  verifyJWT,
  modifyPokemonType,
)
pokemonTypeRouter.delete(
  '/pokemon-types/:typeId',
  logger,
  verifyJWT,
  deletePokemonType,
)
