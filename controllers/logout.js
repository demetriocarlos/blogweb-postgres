const logoutRouter = require('express').Router()
const {Sessions} = require('../models/index')
const {userExtractor} = require('../middleware/authMiddleware')

logoutRouter.delete('/', userExtractor, async (request, response, next) =>{
    try{

        
        if(request.token) {
            await Sessions.destroy({where: {token: request.token}})
        }

        response.status(204).end()
    }catch(error){
        next(error)
    }
})


module.exports = logoutRouter;