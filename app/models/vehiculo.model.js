module.exports = (sequelize, Sequelize) => {
    const Vehiculo = sequelize.define("vehiculo", {
        idVehiculo: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        marca : {
            type: Sequelize.STRING,
        },
        modelo: {
            type: Sequelize.STRING,
        },
        year: {
            type: Sequelize.INTEGER,
        },
        tipo: {
            type: Sequelize.STRING,
        },
        matricula: {
            type: Sequelize.STRING,
        },
        disponibilidad: {
            type: Sequelize.BOOLEAN,
        }
    });
    return Vehiculo;
}