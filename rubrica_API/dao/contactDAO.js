const db = require('../services/db');

const createContact = async function (connection, contact) {

  sql = `INSERT INTO contact 
         (contactId, userId, firstname, surname, email, address, city, phone, sex, deleted) 
         VALUES (?,?,?,?,?,?,?,?,?,?)`;
  params = [contact.contactId, contact.userId, contact.firstname, contact.surname,
  contact.email, contact.address, contact.city, contact.phone, contact.sex, "N"];

  const result = await db.execute(connection, sql, params);

  if (result.affectedRows == 0) return null
  else return contact;


}

const findContactsByUser = async function (connection, userId, reqQuery) {

  sql = "SELECT c.* FROM contact c INNER JOIN user u ON c.userId=u.userId ";
  sql += "WHERE u.userId= ? ";

  params = [userId];

  queryKeys = Object.keys(reqQuery);
  for (i = 0; i < queryKeys.length; i++) {
    if (queryKeys[i] == "initial") {
      if (reqQuery["initial"] != "*")
        sql += " AND UPPER(LEFT(c.surname, 1)) = '" + reqQuery["initial"] + "'";
    } else {
      sql += " AND c." + queryKeys[i] + "= ? ";
      params.push(reqQuery[queryKeys[i]]);
    }
  }

  sql += " ORDER BY c.surname,c.firstname";

  const rows = await db.execute(connection, sql, params);

  return (!rows ? [] : rows);

}

const findContactSurnameInitialsByUser = async function (connection, userId) {

  let sql = `
    SELECT DISTINCT UPPER(LEFT(c.surname, 1)) AS initial
    FROM contact c
    INNER JOIN user u ON c.userId = u.userId
    WHERE u.userId = ?
    AND c.deleted = 'N'
    ORDER BY initial
  `;

  const params = [userId];

  const rows = await db.execute(connection, sql, params);

  return (!rows ? [] : rows);

}


const findContactById = async function (connection, contacId) {

  sql = "SELECT * FROM contact WHERE contactId= ? ";
  params = [contacId];

  const rows = await db.execute(connection, sql, params);
  return (!rows ? [] : rows[0]);

}

const deleteContact = async function (connection, contactId) {
  const sql = "UPDATE contact SET deleted= 'Y' WHERE contactId = ?";
  const params = [contactId];

  const result = await db.execute(connection, sql, params);

  return (result.affectedRows > 0);
}

const updateContact = async function (connection, contact) {
  const sql = `UPDATE contact 
               SET userId = ?, firstname = ?, surname = ?, email = ?, 
                   address = ?, city = ?, phone = ?, sex = ?, deleted = ?
               WHERE contactId = ?`;
  const params = [
    contact.userId,
    contact.firstname,
    contact.surname,
    contact.email,
    contact.address,
    contact.city,
    contact.phone,
    contact.sex,
    contact.deleted || 'N',
    contact.contactId
  ];

  const result = await db.execute(connection, sql, params);

  return (result.affectedRows > 0);
}


module.exports = {
  createContact, findContactsByUser,
  findContactById, deleteContact, updateContact,
  findContactSurnameInitialsByUser
};
