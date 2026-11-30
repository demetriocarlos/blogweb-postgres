const readingRouter = require('express').Router()
const {ReadingList, Blogs, Users} = require('../models/index')
const {userExtractor} = require('../middleware/authMiddleware')

readingRouter.post('/', async  (request, response, next)=> {
    try{
         
        const blog_id = request.body.blog_id || request.body.blogId 
        const user_id = request.body.user_id || request.body.userId

        if(!blog_id || !user_id){
            return response.status(400).json({error:'blog_id and user_id are required'})
        }

 
        const user = await  Users.findByPk(user_id)
        const blog= await Blogs.findByPk(blog_id)
 
        if(!user) {
            return response.status(404).json({error:' usuario no encontrado'})
        }


        if(!blog){
            return response.status(404).json({error:'blog no encontrado'})
        }

        const  existingEntry = await ReadingList.findOne({
            where:{
                user_id,
                blog_id
            }
        })

        if(existingEntry){
            return response.status(400).json({ error: 'blog already added to reading list' })
        }

        const readingList = await ReadingList.create({
            blog_id,
            user_id
        })

        response.status(200).json(readingList)

    }catch(error) {
        console.error('error en reding list', error)
        next(error)
    }
})


readingRouter.put('/:id', userExtractor,  async (request, response, next) => {
    try{
        const id = request.params.id

        const reading = await ReadingList.findByPk(id)

        if (!reading) { 
            return response.status(404).json({ error: 'reading list entry not found' }) 
        }


        if(reading.userId !== request.user.id) {
            return response.status(401).json({error: 'only the owner can mark as read'})
        }


         
        reading.read = request.body.read;
        await reading.save();
        response.json(reading)
         

    }catch (error) {
        console.error('error al actualizar la propiedad', error)
        next(error)
    }
})

module.exports= readingRouter;