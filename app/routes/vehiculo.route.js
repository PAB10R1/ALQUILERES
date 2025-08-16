module.exports = app => {
    const vehiculo = require("../controllers/vehiculo.controller.js");
    const router = require("express").Router();

    router.post("/create/", vehiculo.create);
    router.get("/",  vehiculo.findAll);
    router.get("/:id",  vehiculo.findByPk);
    router.put("/update/:id",  vehiculo.update);
    router.delete("/delete/:id",  vehiculo.delete);

    app.use('/api/vehicle', router);
}