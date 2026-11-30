const jwt = require('jsonwebtoken')
const { SECRET } = require('../util/config')
const {Users, Sessions} = require('../models')


const getTokenFrom = request => {
    const authorization = request.get('authorization');
    if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    return authorization.substring(7); // Extrae el token después de "Bearer "
  }
  return null;
}


// Middleware para extraer el token del encabezado y asignarlo al campo 'request.token'
const tokenExtractor = (request, response, next) => {
  request.token = getTokenFrom(request); // Extrae el token usando la función auxiliar
  next();// Llama a 'next' para pasar el control al siguiente middleware
};


 const userExtractor = async (request, response, next) => {
    // Verifica si el token está presente en request.token
    if(request.token){
        try{
            // Intenta verificar el token usando la clave secreta de las variables de entorno
            const decodedToken = jwt.verify(request.token, SECRET);
            // Si la verificación es exitosa y el token contiene un id, busca el usuario en la base de datos
            
            if (decodedToken.id) {
                const user = await Users.findByPk(decodedToken.id);
                const session = await Sessions.findOne({where: {token: request.token}})




                if (!user) {
                    return response.status(401).json({ error: 'user not found' })
                }

                if(user.disabled){
                    return response.status(401).json({error:'user disabled, contact admin'})
                }


                if(!session){
                    return response.status(401).json({error:'session expired or token revoked'})
                }

                // Asigna el usuario encontrado al objeto request para que esté disponible en los controladores
                request.user = user  
            }

        }catch {
            return response.status(401).json({error: 'token invalid' });
        }
    }else{
        return response.status(401).json({error:'token missing'});
    }
    next();
}



const isAdmin = async (request, response, next) => {
    const user = await Users.findByPk(request.decodedToken.id)
    if (!user.admin){
        return response.status(401).json({ error: 'operation not allowed' })
    }
    next()
}

module.exports={
    tokenExtractor,
    userExtractor,
    isAdmin
}