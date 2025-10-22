/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/
const express = require("express");
const router = express.Router();

const {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
} = require("../controllers/organizer");

router.get("/", async (req, res) => {
  try {
    const organizers = await getOrganizers();
    res.status(200).send(organizers);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const organizer = await getOrganizer(id);
    res.status(200).send(organizer);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;
    if (!name) {
      res.status(400).send({ message: "Please fill in the name" });
    }
    const newOrganizer = await addOrganizer(name, bio, contact);
    res.status(200).send(newOrganizer);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    const updatedOrganizer = await updateOrganizer(id, updates);
    res.status(200).send(updatedOrganizer);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteOrganizer(id);
    res
      .status(200)
      .send({ message: `Organizer with the id ${id} has been deleted` });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
