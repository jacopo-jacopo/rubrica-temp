const db = require('../services/db');

const nextId = async function (connection, counterId) {

  sql="UPDATE counter SET counterValue=counterValue+1 WHERE counterId= ?";
  params=[counterId];

  rows = await db.execute(connection,sql,params);

  sql="SELECT counterValue FROM counter WHERE counterId= ?";

  rows = await db.execute(connection,sql,params);

  return rows[0].counterValue;

}

module.exports = { nextId };
