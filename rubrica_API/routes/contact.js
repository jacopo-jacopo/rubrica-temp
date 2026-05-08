const express = require('express');
const db = require('../services/db');
const counterDAO = require('../dao/counterDAO');
const contactDAO = require('../dao/contactDAO');

const router = express.Router();

router.get('/users/:userId/contacts', async function (req, res) {
    conn = await db.getConnection();
    await conn.beginTransaction();
    res.setHeader('Content-Type', 'application/json');
    try {
        res.json(await contactDAO.findContactsByUser(conn, req.params.userId, req.query));
        await conn.commit();
    } catch (err) {
        console.error(`routes/contact.js:`, err.message, err.stack);
        await conn.rollback();
        res.status(400);
        res.json({erroreMsg: err.message});
    } finally {
        await conn.close();
    }
});

router.get('/users/:userId/contacts/initials', async function (req, res) {
    const conn = await db.getConnection();
    await conn.beginTransaction();
    res.setHeader('Content-Type', 'application/json');
    try {
        const initials = await contactDAO.findContactSurnameInitialsByUser(conn, req.params.userId);
        res.json(initials);
        await conn.commit();
    } catch (err) {
        console.error(`routes/contact.js:`, err.message, err.stack);
        await conn.rollback();
        res.status(400);
        res.json({ erroreMsg: err.message });
    } finally {
        await conn.close();
    }
});

router.get('/contacts/:contactId', async function (req, res) {
    conn = await db.getConnection();
    await conn.beginTransaction();
    res.setHeader('Content-Type', 'application/json');
    try {
        res.json(await contactDAO.findContactById(conn, req.params.contactId));
        await conn.commit();
    } catch (err) {
        console.error(`routes/contact.js:`, err.message, err.stack);
        await conn.rollback();
        res.status(400);
        res.json({erroreMsg: err.message});
    } finally {
        await conn.close();
    }
});

router.post('/contacts', async function (req, res) {
    conn = await db.getConnection();
    await conn.beginTransaction();
    res.setHeader('Content-Type', 'application/json');
    try {
        contact=req.body;
        nextId=await counterDAO.nextId(conn, "contactId");
        contact.contactId=nextId;    
        contact = await contactDAO.createContact(conn, contact);
        if (contact != null) {
            res.status(201)
            res.json(contact);
        } else {
            res.status(500);
        }
        await conn.commit();
    } catch (err) {
        console.error(`routes/contact.js:`, err.message, err.stack);
        await conn.rollback();
        res.status(400);
        res.json({erroreMsg: err.message});
    } finally {
        await conn.close();
    }
});

// DELETE /contacts/:contactId - Cancella un contatto
router.delete('/contacts/:contactId', async function (req, res) {
    const conn = await db.getConnection();
    await conn.beginTransaction();
    res.setHeader('Content-Type', 'application/json');
    try {
        const deleted = await contactDAO.deleteContact(conn, req.params.contactId);
        if (deleted) {
            res.status(200).json({ message: 'Contatto eliminato con successo' });
        } else {
            res.status(404).json({ erroreMsg: 'Contatto non trovato' });
        }
        await conn.commit();
    } catch (err) {
        console.error(`routes/contact.js:`, err.message, err.stack);
        await conn.rollback();
        res.status(400).json({ erroreMsg: err.message });
    } finally {
        await conn.close();
    }
});

// PUT /contacts/:contactId - Modifica un contatto esistente
router.put('/contacts/:contactId', async function (req, res) {
    const conn = await db.getConnection();
    await conn.beginTransaction();
    res.setHeader('Content-Type', 'application/json');
    try {
        const updatedContact = req.body;
        updatedContact.contactId = parseInt(req.params.contactId);

        const result = await contactDAO.updateContact(conn, updatedContact);

        if (result) {
            res.status(200).json({ message: 'Contatto aggiornato con successo', contact: updatedContact });
        } else {
            res.status(404).json({ erroreMsg: 'Contatto non trovato' });
        }
        await conn.commit();
    } catch (err) {
        console.error(`routes/contact.js:`, err.message, err.stack);
        await conn.rollback();
        res.status(400).json({ erroreMsg: err.message });
    } finally {
        await conn.close();
    }
});


module.exports = router;