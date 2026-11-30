const errorHandler = (error, request, response, next) => {
  // 1. Imprimir el error en la consola para depuración
  console.error(error.message)

  // 2. Manejar errores específicos de Sequelize
  if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
    
    return response.status(400).json({ 
      error: error.errors.map(e => e.message) 
    })
  } else if (error.name === 'SequelizeDatabaseError') {
    // Errores de base de datos (ej. formato de ID inválido)
    return response.status(400).json({ error: 'malformatted id' })
  } 
   
  // 3. Pasar cualquier otro error al manejador de errores por defecto de Express
  next(error)
}

module.exports = errorHandler