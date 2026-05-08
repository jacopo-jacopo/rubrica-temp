const mysql = require('mysql2/promise');
const config = require('../config');

async function getConnection() {
  const connection=await mysql.createConnection(config.db);
  return connection;
}


async function execute(connection, sql, params) {
  const [results,fields] = await connection.execute(sql, params);
  return results;
}

module.exports = { getConnection, execute }