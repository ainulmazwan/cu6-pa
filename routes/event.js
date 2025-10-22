/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/

const express = require("express");
const router = express.Router();

const {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

router.get("/", async (req, res) => {
  try {
    const category = req.query.category;
    const page = req.query.page;
    const limit = req.query.limit;
    const sortBy = req.query.sortBy;
    const sort = req.query.sort;
    res.status(200).send(await getEvents(page, limit, sortBy, sort, category));
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    res.status(200).send(await getEvent(id));
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;

    if (!title || !organizer || !date || !location) {
      return res.status(400).send({
        message: "Fill in the required fields",
      });
    }

    const newEvent = await addEvent(
      title,
      organizer,
      date,
      location,
      category,
      description
    );
    res.status(200).send(newEvent);
  } catch (error) {
    res.status(200).send({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;

    const updatedEvent = await updateEvent(id, updates);
    res.status(200).send(updatedEvent);
  } catch (error) {
    res.status(200).send({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const updatedEvent = await deleteEvent(id);
    res
      .status(200)
      .send({ message: `Event with the id ${id} has been deleted` });
  } catch (error) {
    res.status(200).send({ message: error.message });
  }
});

module.exports = router;
