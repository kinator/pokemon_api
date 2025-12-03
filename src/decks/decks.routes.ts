import {
  getDecks,
  getDeck,
  createDeck,
  modifyDeck,
  deleteDeck,
} from './decks.controller'
import { logger, verifyJWT } from '../common/middleware'
import { Router } from 'express'

export const deckRouter = Router()

deckRouter.get('/decks', logger, getDecks)
deckRouter.get('/decks/:deckId', logger, getDeck)
deckRouter.post('/decks/', logger, verifyJWT, createDeck)
deckRouter.patch('/decks/:deckId', logger, verifyJWT, modifyDeck)
deckRouter.delete('/decks/:deckId', logger, verifyJWT, deleteDeck)
