const express = require("express");
const router = express.Router();
const {
  getCuentas,
  getCuentaById,
  createCuenta,
  updateCuenta,
  deleteCuenta
} = require("../controllers/cliente.controller");

/**
 * @swagger
 * /api/cuentas:
 *   get:
 *     summary: Obtener todas las cuentas bancarias
 *     responses:
 *       200:
 *         description: Lista de cuentas
 */
router.get("/", getCuentas);

/**
 * @swagger
 * /api/cuentas/{id}:
 *   get:
 *     summary: Obtener cuenta por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cuenta encontrada
 */
router.get("/:id", getCuentaById);

/**
 * @swagger
 * /api/cuentas:
 *   post:
 *     summary: Crear una cuenta bancaria
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               saldo:
 *                 type: number
 *     responses:
 *       200:
 *         description: Cuenta creada
 */
router.post("/", createCuenta);

/**
 * @swagger
 * /api/cuentas/{id}:
 *   put:
 *     summary: Actualizar una cuenta bancaria
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cuenta actualizada
 */
router.put("/:id", updateCuenta);

/**
 * @swagger
 * /api/cuentas/{id}:
 *   delete:
 *     summary: Eliminar una cuenta bancaria
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cuenta eliminada
 */
router.delete("/:id", deleteCuenta);

module.exports = router;