import express from 'express'
import cors from 'cors';
import uploadContentRoutes from './routes/uploadContent.routes.js'
import dotenv from 'dotenv'

const app = express()

dotenv.config({
  path:
    process.env.NODE_ENV === 'test'
      ? '.env.test'
      : '.env'
})

app.use(cors())
app.use(express.json())



app.use('/upload-content', uploadContentRoutes)

export { app }