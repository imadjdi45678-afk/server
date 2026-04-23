const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 state ديال ESP32
let state = false;

// ⏰ times ديال الجدولة
let times = [
  { time: "08:00", action: "on" },
  { time: "22:00", action: "off" }
];

// 🟢 test route
app.get("/", (req, res) => {
  res.send("Server OK");
});

// 📊 status (مهم للـ dashboard)
app.get("/status", (req, res) => {
  res.json({
    state: state,
    times: times
  });
});

// 💾 update times
app.post("/times", (req, res) => {
  times = req.body;
  res.json({
    ok: true,
    times: times
  });
});

// 🔌 ON
app.get("/on", (req, res) => {
  state = true;
  res.json({
    ok: true,
    state: state
  });
});

// 🔌 OFF
app.get("/off", (req, res) => {
  state = false;
  res.json({
    ok: true,
    state: state
  });
});

// 🚀 PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});