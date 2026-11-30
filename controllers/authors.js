const authorRouter= require('express').Router();
const {Users,Blogs} = require('../models')
const {sequelize} = require('../util/db')


authorRouter.get('/', async (request, response, next) => {
    try{
        const authors = await Blogs.findAll({
            // 1. Seleccionamos las columnas y creamos los alias solicitados
            attributes: [
                'author',
                [sequelize.fn('COUNT', sequelize.col('id')), 'blogs'],
                [sequelize.fn('SUM', sequelize.col('likes')), 'likes']
            ],
            // 2. Agrupamos los resultados por el nombre del autor
            group:['author'],
            // 3. Ordenamos por el total de likes en orden descendente
            order:[
                [sequelize.fn('SUM', sequelize.col('likes')), 'DESC']
            ]
        })
        response.json(authors)
    }catch(error) {
        console.error('Error al cargar los datos de author',error)
        next(error)
    }
})


module.exports= authorRouter;