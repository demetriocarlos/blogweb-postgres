const resetRouter = require('express').Router();
const {Blogs,Users, ReadingList, Sessions} = require('../models')


resetRouter.post('/', async (request,response ) => {
    // Truncate vacía las tablas. cascade: true es necesario para manejar
    // las llaves foráneas entre usuarios y blogs [3, 4].
    await Sessions.destroy({ where: {}, restartIdentity: true, truncate: true }) 
    await ReadingList.destroy({ where: {}, restartIdentity: true, truncate: true })

    await Blogs.destroy({truncate:true, restartIdentity: true , cascade:true})
    await Users.destroy({truncate:true, restartIdentity: true , cascade:true})
 
    response.status(204).end()
})



module.exports= resetRouter;

