/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/

const Event = require("../models/event");

async function getEvents(
  page = 1,
  limit = 10,
  sortBy = "date",
  sort = "asc",
  category
) {
  // apply the filters
  let filter = {};

  // if category exists, then only add it into the filter container
  if (category) {
    filter.category = category;
  }

  if (sort === "desc") {
    sort = -1;
  } else {
    sort = 1; // default sortBy = asc
  }

  return await Event.find(filter)
    .populate("organizer")
    .limit(limit) // limit the number of items
    .skip((page - 1) * limit)
    // only sort if sortBy = title or date
    .sort(sortBy === "title" || sortBy === "date" ? { [sortBy]: sort } : null);
}

async function getEvent(id) {
  return await Event.findById(id).populate("organizer");
}

async function addEvent(
  title,
  organizer,
  date,
  location,
  category,
  description
) {
  const newEvent = new Event({
    title,
    organizer,
    date,
    location,
    category,
    description,
  });

  await newEvent.save();
  return newEvent;
}

async function updateEvent(id, updates) {
  const updatedEvent = await Event.findByIdAndUpdate(id, updates, {
    new: true,
  });
  return updatedEvent;
}

async function deleteEvent(id) {
  await Event.findByIdAndDelete(id);
  return;
}

module.exports = { getEvents, getEvent, addEvent, updateEvent, deleteEvent };
