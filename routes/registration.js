/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/

const express = require("express");
const router = express.Router();

const {
  addRegistration,
  getRegistrations,
} = require("../controllers/registration");

router.post("/", async (req, res) => {
  try {
    const event = req.body.event;
    const name = req.body.name;
    const email = req.body.email;
    const phone = req.body.phone;
    const registrationDate = req.body.registrationDate;

    if (!event || !name || !email || !phone) {
      return res.status(400).send({
        message: "Fill in the required fields",
      });
    }

    const newRegistration = await addRegistration(
      event,
      name,
      email,
      phone,
      registrationDate
    );
    res.status(200).send(newRegistration);
  } catch (error) {
    res.status(200).send({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const eventId = req.query.event;
    res.status(200).send(await getRegistrations(eventId));
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
