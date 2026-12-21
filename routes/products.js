import express from 'express'
import { products } from '../controllers/user.js'

let productRoutes = express.Router()


productRoutes.get('/',products)

export default productRoutes