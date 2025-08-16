module.exports = (sequelize, Sequelize) => {
    const Alquiler = sequelize.define("alquiler", {
        idAlquiler: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        idCliente: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'clientes',
                key: 'idCliente'
            }
        },
        idVehiculo: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'vehiculos',
                key: 'idVehiculo'
            }
        },
        fechaInicio: {
            type: Sequelize.DATE,
        },
        fechaFin: {
            type: Sequelize.DATE,
        },
        precioDiario: {
            type: Sequelize.FLOAT,
        },
        total: {
            type: Sequelize.FLOAT,
        }
    });
    return Alquiler;
}