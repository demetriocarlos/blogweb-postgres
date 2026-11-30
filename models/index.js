const Blogs = require('./blog')
const Users = require('./user')
const ReadingList = require('./readingList')
const Sessions= require('./session')
Users.hasMany(Blogs)
Blogs.belongsTo(Users)

Users.hasMany(Sessions)
Sessions.belongsTo(Users)

//User.sync({alter: true})
//Blog.sync({alter: true})

Users.belongsToMany(Blogs, {through :ReadingList, as:'readings'})
Blogs.belongsToMany(Users, {through: ReadingList, as:'in_reading_lists' })

module.exports={
    Blogs,
    Users,
    ReadingList,
    Sessions
}