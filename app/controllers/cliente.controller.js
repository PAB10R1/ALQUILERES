const db = require("../models");
const Cliente = db.cliente;   

exports.create = (req, res) => {
    if (!req.body.nombre){
        return res.status(400).send ({
            message: "You have to fill all the fields bro"
        });
    };

    const cliente = {
        nombre: req.body.nombre,
        email: req.body.email,
        telefono: req.body.telefono,
        direccion: req.body.direccion,
        fecha_registro: req.body.fecha_registro || new Date()
    };

    Cliente.create(cliente)
        .then(data => {
            res.send(data);
        }).catch (err => {
            res.status(500).send({
                message: err.message || "something bad happened with the server"
            });
        });
};

exports.findAll = (req, res) => {
    Cliente.findAll()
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

    Cliente.findByPk(id)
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

    Cliente.update(req.body, {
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

    Cliente.destroy({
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