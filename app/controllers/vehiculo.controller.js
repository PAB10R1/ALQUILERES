const db = require("../models");
const Vehiculo = db.vehiculo;   

exports.create = (req, res) => {
    if (!req.body.marca){
        return res.status(400).send ({
            message: "You have to fill all the fields bro, of the car"
        });
    };

    const vehiculo = {
        marca: req.body.marca,
        modelo: req.body.modelo,
        year: req.body.year,
        tipo: req.body.tipo,
        matricula: req.body.matricula,
        disponibilidad: req.body.disponibilidad || true
    };

    Vehiculo.create(vehiculo)
        .then(data => {
            res.send(data);
        }).catch (err => {
            res.status(500).send({
                message: err.message || "something bad happened with the server"
            });
        });
};

exports.findAll = (req, res) => {
    Vehiculo.findAll()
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

    Vehiculo.findByPk(id)
        .then(data => {
            res.send(data);
        }).catch (err => {
            res.status(500).send({
                message: err.message || "something bad happened with the server"
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Vehiculo.update(req.body, {
        where: { id: id }
    }).then(num => {
            if (num == 1) {
                res.send({
                    message: "Objeto was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Objeto with id=${id}. Maybe Objeto was not found or req.body is empty!`
                });
            }
        }).catch(err => {
            res.status(500).send({
                message: err.message || "Something bad happened with the server"
            });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;

    Vehiculo.destroy({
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