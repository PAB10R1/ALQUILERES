const db = require("../models");
const Alquiler = db.alquiler;   

exports.create = (req, res) => {
    if (!req.body.idCliente || !req.body.idVehiculo || !req.body.fechaInicio || !req.body.precioDiario){
        return res.status(400).send ({
            message: "You have to fill all the fields bro"
        });
    };  
    const alquiler = {
        idCliente: req.body.idCliente,
        idVehiculo: req.body.idVehiculo,
        fechaInicio: req.body.fechaInicio,
        precioDiario: req.body.precioDiario,
    };

    Alquiler.create(alquiler)
        .then(data => {
            res.send(data);
        }).catch (err => {
            res.status(500).send({
                message: err.message || "something bad happened with the server"
            });
        });
};


exports.findAll = (req, res) => {
    Alquiler.findAll()
        .then(data => {
            res.send(data);
        }).catch (err => {
            res.status(500).send({
                message: err.message || "something bad happened with the server"
            });
        });
};

exports.findByPk = (req, res) => {
    const id = req.params.id;

    Alquiler.findByPk(id)
        .then(data => {
            res.send(data);
        }).catch (err => {
            res.status(500).send({
                message: err.message || "something bad happened with the server"
            });
        });
};

//INGE ACÁ LA VERDAD SI BUSQUE EN GOOGLE PORQUE NO SABÍA COMO HACERLO EXACTAMENTE
//POR ESO TUVE QUE INVESTIGAR UN POCO ESO DEL "AWAIT" Y "ASYNC"
exports.update = async (req, res) => {
    const id = req.params.id;

    try {
        // Buscar el alquiler existente
        const alquilerPrevio = await Alquiler.findByPk(id);
        if (!alquilerPrevio) {
            return res.status(404).send({
                message: `Alquiler con id=${id} no encontrado`
            });
        }

        // Tomar fecha de inicio y precio que ya están en BD
        const fechaInicio = alquilerPrevio.fechaInicio;
        const precioDiario = alquilerPrevio.precioDiario;

        // Tomar la nueva fecha de fin desde el body
        const fechaFin = req.body.fechaFin;

        // Calcular total (diferencia en días * precio diario)
        const total = ((new Date(fechaFin) - new Date(fechaInicio)) / (1000 * 60 * 60 * 24)) * precioDiario;

        // Actualizar el registro solo con fechaFin y total
        const [num] = await Alquiler.update(
            { fechaFin, total },
            { where: { idAlquiler: id } }
        );

        if (num === 1) {
            res.send({ message: "Alquiler actualizado correctamente." });
        } else {
            res.send({ message: `No se pudo actualizar el alquiler con id=${id}.` });
        }
    } catch (err) {
        res.status(500).send({
            message: err.message || "Error en el servidor"
        });
    }
};

exports.delete = (req, res) => {
    const id = req.params.id;

    Alquiler.destroy({
        where: { id: id }
    }).then(num => {
            if (num == 1) {
                res.send({
                    message: "Objeto was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Objeto with id=${id}. Maybe Objeto was not found!`
                });
            }
        }).catch(err => {
            res.status(500).send({
                message: err.message || "Something bad happened with the server"
            });
    });
};