const { sql } = require("../config/db");

const getSucursales = async (req, res) => {
  try {
    const result = await sql.query("SELECT * FROM Sucursales");
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = { getSucursales };