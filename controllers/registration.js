/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/

const Registration = require("../models/registration");

async function addRegistration(event, name, email, phone, registrationDate) {
  const newRegistration = new Registration({
    event,
    name,
    email,
    phone,
    registrationDate,
  });

  // check if the email provided is already exist
  const emailExists = await Registration.findOne({
    event,
    email,
  });
  // if email exists, throw an error
  if (emailExists) {
    throw new Error(
      "Email already registered. Please provide a different email."
    );
  }

  await newRegistration.save();
  return newRegistration;
}

async function getRegistrations(eventId) {
  const registrations = await Registration.find({ event: eventId }).populate(
    "event"
  );
  return registrations;
}

module.exports = { addRegistration, getRegistrations };
