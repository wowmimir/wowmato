import multer from 'multer'
import { authUserMiddleware,authFoodPartnerMiddleware } from '../middlewares/auth.middleware.js'
import {createFood,getFoodItems,likeFood,saveFood,getSaveFood} from '../controllers/food.controller.js'
import express from 'express'


const router = express.Router()

const upload = multer({
    storage: multer.memoryStorage(),
})


/* POST /api/food/ [protected]*/
router.post('/', authFoodPartnerMiddleware,
    upload.single("mama"), createFood)


/* GET /api/food/ [protected] */
router.get("/", authUserMiddleware, getFoodItems)


router.post('/like', authUserMiddleware, likeFood)


router.post('/save', authUserMiddleware, saveFood
)


router.get('/save', authUserMiddleware, getSaveFood
)


export default router