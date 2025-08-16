module.exports = (sequelize, Sequelize) => {
    const Cliente = sequelize.define("cliente", {
        idCliente: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: Sequelize.STRING,
        },
        email: {
            type: Sequelize.STRING,
        },
        telefono: {
            type: Sequelize.STRING,
        },
        direccion: {
            type: Sequelize.STRING,
        },
        fecha_registro: {
            type: Sequelize.DATE,
        }
    });
    return Cliente;
}