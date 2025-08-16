const dbConfig = require('../config/db.config.js');
const Sequelize = require('sequelize');

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, { 
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    dialectOptions: {
        ssl: {
            require: false,
            rejectUnauthorized: false
        }
    },
    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquire: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle    
    },
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.cliente = require('./cliente.model')(sequelize, Sequelize);
db.vehiculo = require('./vehiculo.model')(sequelize, Sequelize);
db.alquiler = require('./alquiler.model')(sequelize, Sequelize);

db.cliente.hasMany(db.alquiler, { foreignKey: 'idCliente' });
db.alquiler.belongsTo(db.cliente, { foreignKey: 'idCliente' });

db.vehiculo.hasMany(db.alquiler, { foreignKey: 'idVehiculo' });
db.alquiler.belongsTo(db.vehiculo, { foreignKey: 'idVehiculo' });

module.exports = db;
