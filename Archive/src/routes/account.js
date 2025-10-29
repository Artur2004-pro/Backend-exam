import express from 'express'
import { isAuthenticated } from '../middlewares/isAuthenticated.js'
import accountController from '../controllers/accountController.js'
export const accountRouter = express.Router()


accountRouter.use(isAuthenticated)

accountRouter.get('/search/:text', accountController.searchUsers)
accountRouter.get("/requests", accountController.requests);
accountRouter.get("/account/:id", accountController.getAccount);

accountRouter.post("/follow/:id", accountController.follow);
accountRouter.post("/accept/:id", accountController.accept);

accountRouter.delete("/unfollow/:id", accountController.unfollow);
accountRouter.delete("/decline/:id", accountController.decline);