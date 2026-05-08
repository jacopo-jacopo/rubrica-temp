const db = require('../services/db');

const findUsers = async function (connection,reqQuery) {

  sql = "SELECT * FROM user";
  params=[];

  queryKeys = Object.keys(reqQuery);
  for (i = 0; i < queryKeys.length; i++) {
    sql+=(i==0)?" WHERE ":" AND ";
    sql += queryKeys[i] + "= ?";
    params.push(reqQuery[queryKeys[i]]);
  }

  const rows = await db.execute(connection,sql,params);

  return (!rows ? [] : rows);

}

const findUserById = async function (connection,userId) {

  sql = "SELECT * FROM user WHERE userId= ? ";
  params=[userId]
  const rows = await db.execute(connection,sql,params);
  return (!rows ? [] : rows);

}

module.exports = { findUsers, findUserById };
