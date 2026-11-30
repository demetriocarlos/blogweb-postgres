const {Model, DataTypes}= require("sequelize");
const {sequelize} = require('../util/db');


class Blogs extends Model {}

Blogs.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    author:{
        type:DataTypes.TEXT
    },
    url:{
        type:DataTypes.TEXT,
        allowNull:false
    },
    title:{
        type:DataTypes.TEXT,
        allowNull:false
    },
    likes:{
        type:DataTypes.INTEGER,
        defaultValue:0
    },
    year:{
        type: DataTypes.INTEGER,
        validate:{
            min:{
                args: 1991,
                msg:'year must be at least 1991'
            },
            max: {
                args: new Date().getFullYear(),
                msg: `Year cannot be greater than ${new Date().getFullYear()}`
            }
        }
    }
},{
    sequelize,
    underscored:true,
    timestamps:true,
    modelName: 'blogs'
})
 
module.exports = Blogs;
