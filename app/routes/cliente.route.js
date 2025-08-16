module.exports = app => {
    const cliente = require("../controllers/cliente.controller.js");
    const router = require("express").Router();

    router.post("/create/", cliente.create);
    router.get("/",  cliente.findAll);
    router.get("/:id",  cliente.findByPk);
    router.put("/update/:id",  cliente.update);
    router.delete("/delete/:id",  cliente.delete);

    app.use('/api/client', router);
}