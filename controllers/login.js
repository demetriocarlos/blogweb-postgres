const jwt = require("jsonwebtoken")
const loginRouter= require("express").Router()


const {SECRET} = require("../util/config");
const { Users, Sessions } = require("../models");

loginRouter.post("/", async (request, response,next) => {
    try{
        const body = request.body;
        
        
        const user = await Users.findOne({
            where:{
                username: body.username
            }
        })

          
        const passwordCorrect = user === null ? false : body.password === user.password;

        if(!(user && passwordCorrect)){
            return response.status(401).json({  
                error:'invalid username or password'
            })
        }


         

        if (user.disabled) {
            return response.status(401).json({
                error: 'account disabled, please contact admin'
            })
        }  


        const userForToken = {
            username : user.username,
            id: user.id,
        }
   

        const token = jwt.sign(userForToken, SECRET)

         await Sessions.create({userId: user.id, token})

          

        response.status(200).send({token, username: user.username, name:user.name})

    }catch(error){
        console.error("error al iniciar sesion")
        next(error)
    }
})

module.exports= loginRouter;