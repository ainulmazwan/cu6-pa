/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/

const Organizer = require("../models/organizer");

async function getOrganizers() {
  const organizers = await Organizer.find();
  return organizers;
}

async function getOrganizer(id) {
  const organizer = await Organizer.findById(id);
  return organizer;
}

async function addOrganizer(name, bio, contact) {
  const newOrganizer = new Organizer({
    name,
    bio,
    contact,
  });
  await newOrganizer.save();
  return newOrganizer;
}

async function updateOrganizer(id, updates) {
  const updatedOrganizer = await Organizer.findByIdAndUpdate(id, updates, {
    new: true,
  });
  return updatedOrganizer;
}

async function deleteOrganizer(id) {
  await Organizer.findByIdAndDelete(id);
  return;
}

module.exports = {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
};
