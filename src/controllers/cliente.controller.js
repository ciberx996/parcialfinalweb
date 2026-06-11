const { sql } = require("../config/db");

const getCuentas = async (req, res) => {
  try {
    const result = await sql.query(`
      SELECT c.*, s.Nombre AS SucursalNombre 
      FROM CuentasBancarias c
      LEFT JOIN Sucursales s ON c.SucursalId = s.Id
    `);
    res.json(result.recordset);
  } catch (error) {
    console.error("ERROR LISTAR:", error);
    res.status(500).json({ message: error.message });
  }
};

const getCuentaById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await sql.query`
      SELECT c.*, s.Nombre AS SucursalNombre 
      FROM CuentasBancarias c
      LEFT JOIN Sucursales s ON c.SucursalId = s.Id
      WHERE c.Id = ${id}
    `;
    res.json(result.recordset[0]);
  } catch (error) {
    console.error("ERROR OBTENER:", error);
    res.status(500).json({ message: error.message });
  }
};

const createCuenta = async (req, res) => {
  try {
    const { saldo, sucursalId } = req.body;
    await sql.query`
      INSERT INTO CuentasBancarias (Saldo, Retiro, Deposito, SucursalId) 
      VALUES (${saldo}, ${0}, ${0}, ${sucursalId || null})
    `;
    res.json({ message: "Cuenta creada" });
  } catch (error) {
    console.error("ERROR CREAR:", error);
    res.status(500).json({ message: error.message });
  }
};

const updateCuenta = async (req, res) => {
  try {
    const { id } = req.params;
    const { saldo, sucursalId } = req.body;
    await sql.query`
      UPDATE CuentasBancarias 
      SET Saldo=${saldo}, SucursalId=${sucursalId || null}
      WHERE Id=${id}
    `;
    res.json({ message: "Cuenta actualizada" });
  } catch (error) {
    console.error("ERROR ACTUALIZAR:", error);
    res.status(500).json({ message: error.message });
  }
};

const deleteCuenta = async (req, res) => {
  try {
    const { id } = req.params;
    await sql.query`DELETE FROM CuentasBancarias WHERE Id=${id}`;
    res.json({ message: "Cuenta eliminada" });
  } catch (error) {
    console.error("ERROR ELIMINAR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCuentas, getCuentaById, createCuenta, updateCuenta, deleteCuenta };