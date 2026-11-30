const {Model, DataTypes} = require('sequelize')
const {sequelize} = require('../util/db')

class Users extends Model {}


Users.init({
    id: {
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    username:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false,
        validate: {
            isEmail: {
                msg: 'username must be a valid email address'
            }
        }
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    admin: {    
        type: DataTypes.BOOLEAN,    
        defaultValue: false  
    },
    disabled: {    
        type: DataTypes.BOOLEAN,    
        defaultValue: false  
    },
},{
    sequelize,
    underscored:true,
    timestamps:true,
    modelName:'users'
})

module.exports = Users;

