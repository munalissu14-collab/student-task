const pool = require("./database");

async function testConnection() {
  try {
    const connection =
      await pool.getConnection();

    console.log(
      "MySQL database connected successfully."
    );

    connection.release();

    await pool.end();

    process.exit(0);
  } catch (error) {
    console.error(
      "MySQL connection failed:"
    );

    console.error(error.message);

    process.exit(1);
  }
}

testConnection();