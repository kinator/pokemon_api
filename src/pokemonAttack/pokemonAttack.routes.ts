import {
  getPokemonAttacks,
  getPokemonAttack,
  createPokemonAttack,
  modifyPokemonAttack,
  deletePokemonAttack,
} from './pokemonAttack.controller'
import { logger, verifyJWT } from '../common/middleware'
import { Router } from 'express'

export const pokemonAttackRouter = Router()

pokemonAttackRouter.get('/pokemon-attacks', logger, getPokemonAttacks)
pokemonAttackRouter.get(
  '/pokemon-attacks/:pokemonAttackId',
  logger,
  getPokemonAttack,
)
pokemonAttackRouter.post(
  '/pokemon-attacks',
  logger,
  verifyJWT,
  createPokemonAttack,
)
pokemonAttackRouter.patch(
  '/pokemon-attacks/:pokemonAttackId',
  logger,
  verifyJWT,
  modifyPokemonAttack,
)
pokemonAttackRouter.delete(
  '/pokemon-attacks/:pokemonAttackId',
  logger,
  verifyJWT,
  deletePokemonAttack,
)
