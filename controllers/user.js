const userRouter = require('express').Router();
const {Users, Blogs,ReadingList} = require('../models')
const {tokenExtractor, isAdmin} = require('../middleware/authMiddleware');
 



userRouter.get('/', async (request, response, next) => {
    try{
        const users = await Users.findAll({
            include: {
                model: Blogs,
                attributes: {
                    exclude:['userId']
                }
            }
        });
        response.json(users)
    }catch(error){
        console.error("Error al cargar los usuarios",error)
        next(error)
    }
})

userRouter.post('/', async (request, response, next) => {
    try{
         
        const user = await Users.create(request.body);
        response.json(user)
    }catch(error){
        console.error("Error al crear al usuario",error)
        next(error)
    }
})


userRouter.put('/:username', tokenExtractor, isAdmin, async (request, response)  =>  {
    const user = await Users.findOne({
        where:{
            username: request.params.username
        }
    })

    if (user){
        user.disabled = request.body.disabled
        await user.save()
        response.json(user)
    } else {
        response.status(404).end()
    }
})


userRouter.get('/:id', async (request, response, next) => {
    try{

        const where = {}
        if(request.query.read) {
            where.read = request.query.read ==='true'
        }

        const user = await  Users.findByPk(request.params.id,{
             
            include:[{
                model: Blogs,
                attributes: { exclude: ['userId'] }
                },
                {
                    model:Blogs,
                    as:'readings',
                    attributes:  {exclude:['userId']},
                    through:{
                        attributes:['read', 'id'],
                        where
                    },
                     
                }
            ]
        })

        if(user){
            response.json(user)
        }else{
            response.status(404).end();
        }
    }catch(error){
        console.error("Error al optener el usuario por id", error)
        next(error)
    }
})
 


userRouter.put('/:id', async (request, response,next) => {
    try{
        const user = await Users.findOne({
            where:{
                username:request.params.username
            }
        })

        if(user){
            user.name = request.body.name;
            await user.save();
            response.json(user)
        }else{
            response.status(404).end()
        }
    }catch(error){
        console.error("Error al actualizar user", error)
        next(error)
    }
})


module.exports = userRouter;
