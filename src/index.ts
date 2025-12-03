import express from 'express'
import cors from 'cors'
import { pokemonCardRouter } from './pokemonCard/pokemonCard.routes'
import { pokemonAttackRouter } from './pokemonAttack/pokemonAttack.routes'
import { userRouter } from './user/user.routes'
import { deckRouter } from './decks/decks.routes'
import { pokemonTypeRouter } from './pokemonType/pokemonType.routes'

import swaggerUi from 'swagger-ui-express'
import YAML from 'yamljs'
import path from 'path'

export const app = express()
const port = process.env.PORT

app.use(express.json())

const swaggerDocument = YAML.load(path.join(__dirname, './common/swagger.yaml'))
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

app.use(pokemonCardRouter)
app.use(pokemonAttackRouter)
app.use(userRouter)
app.use(deckRouter)
app.use(pokemonTypeRouter)

app.use(
  cors({
    origin: '*',
    methods: 'GET, POST, PATCH, PUT, DELETE',
    allowedHeaders: ' Content-Type, Authorization',
  }),
)

console.log(`the server is listening on port ${port}`)
export const server = app.listen(port)

export function stopServer() {
  server.close()
}
