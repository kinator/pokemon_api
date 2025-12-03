import { NextFunction, Response, Request } from 'express'
import jwt from 'jsonwebtoken'

export const verifyJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization
  if (authHeader) {
    const token = authHeader.split(' ')[1] // On récupère le token
    const decodedToken = jwt.verify(
      token,
      process.env.JWT_SECRET as jwt.Secret,
    ) as {
      userId: string
    }
    const userId = decodedToken.userId
    req.query = {
      userId: userId,
    }
    next()
  } else {
    res.sendStatus(401) // Pas de token fourni
  }
}

export const logger = (req: Request, _res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString()
  console.log(`[${timestamp}] Requête reçue : ${req.method} ${req.url}`)
  next() // Passe à la prochaine fonction middleware ou route
}
