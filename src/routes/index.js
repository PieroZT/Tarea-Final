
const { Router } = require("express");

const router = Router();

const procesosRoutes = require("./procesos.routes");
const sufragiosRoutes = require("./sufragios.routes");

router.use("/procesos", procesosRoutes);
router.use("/sufragios", sufragiosRoutes);

module.exports = router;
