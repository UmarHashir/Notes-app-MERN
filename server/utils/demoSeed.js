const Note = require("../models/Note");

const DEMO_EMAIL = "demo@notesapp.app";
const DEMO_NAME = "Demo User";

const SAMPLE_NOTES = [
  {
    title: "Welcome to Notes App 👋",
    content:
      "This is a demo account with sample notes. Try searching for a keyword, editing this note, changing its color, or deleting it — then create your own note with the + button.",
    category: "Personal",
    color: "blue",
  },
  {
    title: "Project Ideas",
    content:
      "1. Portfolio website with Next.js\n2. Expense tracker with charts\n3. Real-time chat app with Socket.io\n4. Habit tracker mobile app in Flutter",
    category: "Ideas",
    color: "yellow",
  },
  {
    title: "MERN Stack Study Notes",
    content:
      "MongoDB for data, Express + Node for the API, React for the UI. JWT tokens secure the routes, and Mongoose models keep the data structured. Search this note by typing 'JWT' in the search bar.",
    category: "Study",
    color: "green",
  },
  {
    title: "Weekly Work Plan",
    content:
      "Monday: finish API endpoints. Tuesday: polish the dashboard UI. Wednesday: write tests. Thursday: deploy and verify. Friday: review and plan next week.",
    category: "Work",
    color: "red",
  },
  {
    title: "Grocery List",
    content: "Milk, eggs, bread, coffee, rice, chicken, vegetables, and fruit for the week.",
    category: "Personal",
    color: "slate",
  },
];

// Idempotent: only seeds when the demo user currently has no notes,
// so repeat demo logins never duplicate the sample set. If a visitor
// deletes every demo note, the next demo login re-seeds them.
const seedDemoNotes = async (userId) => {
  const existingCount = await Note.countDocuments({ user: userId });

  if (existingCount > 0) {
    return;
  }

  await Note.insertMany(
    SAMPLE_NOTES.map((note) => ({ ...note, user: userId }))
  );
};

module.exports = { DEMO_EMAIL, DEMO_NAME, seedDemoNotes };
