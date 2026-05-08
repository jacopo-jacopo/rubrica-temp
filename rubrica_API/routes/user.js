const express = require('express');
const db = require('../services/db');
const userDAO = require('../dao/userDAO');

const router = express.Router();

router.get('/users', async function (req, res) {
    conn=await db.getConnection();
    await conn.beginTransaction();
    res.setHeader('Content-Type', 'application/json');
    try {
        res.json(await userDAO.findUsers(conn,req.query));
        await conn.commit();
    } catch (err) {
        console.error(`routes/user.js:`, err.message, err.stack);
        await conn.rollback();
        res.status(400);
        res.json({erroreMsg: err.message});
    } finally {
        await conn.close();
    }
  });

  router.get('/users/:userId', async function (req, res) {
    conn=await db.getConnection();
    await conn.beginTransaction();
    res.setHeader('Content-Type', 'application/json');
    try {
        res.json(await userDAO.findUserById(conn, req.params.userId));
        conn.commit();
    } catch (err) {
        console.error(`routes/user.js:`, err.message, err.stack);
        await conn.rollback();
        res.status(400);
        res.json({erroreMsg: err.message});
    } finally {
        await conn.close();
    }
  });  

module.exports = router;