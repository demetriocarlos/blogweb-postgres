const blogRouter = require("express").Router();
const {Blogs, Users}= require("../models");
const {Op} = require('sequelize')
const {userExtractor} = require('../middleware/authMiddleware')


const blogFinder = async (req, res, next) => {
    
  // Busca el blog por ID usando el parámetro de la URL [2]
  req.blog = await Blogs.findByPk(req.params.id)
  
  // Si no existe, corta la ejecución con un 404 [2]
  if (!req.blog) {
    return res.status(404).end()
  }
  
  // Si existe, continúa al siguiente controlador [2]
  next()
}


blogRouter.get('/', async (request, response, next) => {
    try{
        const where ={}


        if(request.query.search){
            // Definimos una condición OR para las dos columnas
            where[Op.or] = [ 
                {
                
                    title:{
                        // [Op.iLike] es específico de Postgres para búsquedas insensibles a mayúsculas
                        // Usamos los comodines % para buscar la palabra en cualquier parte del título
                        [Op.iLike]: `%${request.query.search}%`
                    }
                },
                {
                    author:{
                        [Op.iLike]:`%${request.query.search}%`
                    }
                }
            ]
        }

        const blogs = await Blogs.findAll({
            attributes: { exclude: ['userId']},
            include:{
                model: Users,
                attributes: ['name']
            },
            where,
            order:[
                ['likes', 'DESC']
            ]
        });
        response.status(200).json(blogs)
    }catch(error){
        console.error("Error al optener los blogs",error)
        next(error);
    }
})


/**
 * blogRouter.get('/', async (request, response, next) => {
    
    try{
        const blogs = await Blog.findAll({
            attributes: { exclude: ['userId']},
            include:{
                model: User,
                attributes: ['name']
            }
        });
        response.status(200).json(blogs)
    }catch(error){
        console.error("Error al optener los blogs",error)
        next(error);
    }
})

 */

blogRouter.post("/", userExtractor, async (request, response, next) => {
    try{
        const user = request.user

        const blogs = await Blogs.create({
            ...request.body,
            userId:user.id
        });

        return response.status(201).json(blogs)
    }catch(error){
        console.error("Error al crear un nuevo blog",error)
         next(error);
    }
})

blogRouter.get('/:id', blogFinder, async (request, response,next) => {
    
    try{
        response.status(200).json(request.blog)
    }catch(error){
        next(error)
    }
} )

blogRouter.delete('/:id',blogFinder, userExtractor, async (request, response,next)=> {
    try{
        
        // Comparamos el ID del dueño del blog con el ID del usuario autenticado
        if (request.blog.userId !== request.user.id) {
            return response.status(403).json({ 
            error: 'only the creator can delete this blog' 
      })
    }
        // Si es el dueño, procedemos a la eliminación
        await request.blog.destroy();

        response.status(204).end();
    }catch(error){
        console.error("Error al eliminar el blog",error)
        next(error)
    }
})
  

blogRouter.put('/:id', blogFinder,  async (request,response, next) => {
    try{
          
        if(request.body.likes !== undefined){
             request.blog.likes = request.body.likes;
             await request.blog.save()
            response.json(request.blog)
        }else{
            response.status(404).json({ error: 'Likes field is required' })
        }
    }catch(error){
        console.error("Error al actualizar el blog",error)
        next(error)
    }
})

module.exports= blogRouter;    