const blogRouter = require("express").Router();
const Blog= require("../model/blog");

blogRouter.get('/blogs', async (request, response) => {
    
    try{
        const blogs = await Blog.findAll();
        response.status(200).json(blogs)
    }catch(error){
        console.error("Error al optener los blogs")
    }
})

blogRouter.post("/blogs", async (request, response) => {
    try{
        const blogs = await Blog.create(request.body);
        return response.status(201).json(blogs)
    }catch(error){
        console.error("Error al crear un nuevo blog")
         return response.status(400).json({ error: error.message })
    }
})

blogRouter.delete('/blogs/:id', async (request, response)=> {
    try{
        const blog = await Blog.findByPk(request.params.id);
        if(blog){
            await blog.destroy();
            response.status(204).end();
        }else{
            response.status(404).end();
        }
    }catch(error){
        console.error("Error al eliminar el blog")
    }
})

module.exports= blogRouter;