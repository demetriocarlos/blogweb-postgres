const {DataTypes,} = require('sequelize')
const { down } = require('./20261019_15_admin_and_disabled_to_users')


module.exports = {
    up: async ({context: queryInterface}) => {
        await queryInterface.addColumn('blogs', 'year', {
            type: DataTypes.INTEGER,
            allowNull: true
        })
    },
    down: async ({context: queryInterface}) => {
        await queryInterface.removeColumn('blogs', 'year')
    }
}



