const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();


const eventsFilePath = path.join(__dirname, '..', 'data', 'events.json');

// Get all events
router.get('/', (req, res) => {
    fs.readFile(eventsFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to read events data' });
        }
        const events = JSON.parse(data);
        res.json(events);
    });
});
// post a new event
router.post('/', (req, res) => {
    const newEvent = req.body;
    fs.readFile(eventsFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to read events data' });
        }
        const events = JSON.parse(data);
        events.push(newEvent);
        fs.writeFile(eventsFilePath, JSON.stringify(events, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to save new event' });
            }
            res.status(201).json(newEvent);
        });
    });
});
//put update an eventit should update an event by id
router.put('/:id', (req, res) => {
    const eventId = req.params.id;
    const updatedEvent = req.body;
    fs.readFile(eventsFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to read events data' });
        }
        let events = JSON.parse(data);
        const eventIndex = events.findIndex(event => event.id === eventId);
        if (eventIndex === -1) {
            return res.status(404).json({ error: 'Event not found' });
        }
        events[eventIndex] = { ...events[eventIndex], ...updatedEvent };
        fs.writeFile(eventsFilePath, JSON.stringify(events, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to update event' });
            }
            res.json(events[eventIndex]);
        });
    });
});
// Delete an event by id
router.delete('/:id', (req, res) => {
    const eventId = req.params.id;
    fs.readFile(eventsFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to read events data' });
        }
        let events = JSON.parse(data);
        const eventIndex = events.findIndex(event => event.id === eventId);
        if (eventIndex === -1) {

            return res.status(404).json({ error: 'Event not found' });
        }
        events.splice(eventIndex, 1);
        fs.writeFile(eventsFilePath, JSON.stringify(events, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to delete event' });
            }
            res.status(204).end();
        });
    });
});

// Export the router



module.exports = router;