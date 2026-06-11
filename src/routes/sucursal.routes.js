const express = require("express");
const router = express.Router();
const { getSucursales } = require("../controllers/sucursal.controller");

/**
 * @swagger
 * /api/persona/sucursales:
 *   get:
 *     summary: Obtener todas las sucursales
 *     responses:
 *       200:
 *         description: Lista de sucursales
 */
router.get("/", getSucursales);

module.exports = router;