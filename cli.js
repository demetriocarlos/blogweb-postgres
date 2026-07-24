require('dotenv').config()

const { Sequelize, Model, DataTypes } = require('sequelize')
const Blog= require("./model/blog");
const {sequelize} = require("./config/db")
 

//  Función principal para conectar, consultar y cerrar
const main = async () => {
    try{
        // Recuperar todos los blogs de la base de datos
        const blogs = await Blog.findAll()

        // Imprimir en el formato solicitado: <author>: '<title>', <likes> likes 

        blogs.forEach((blog) => {
            console.log(`${blog.author}: '${blog.title}', ${blog.likes} likes`)
        })

        // Cerrar la conexión para que el proceso termine
        await sequelize.close()
    }catch(error){
        console.error('No se pudo conectar a la base de datos:', error)
    }
}

main()