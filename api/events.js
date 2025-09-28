// api/events.js

export default function handler(req, res) {
  // Generate 20 random events
  const generateRandomEvent = () => ({
    timestamp: new Date().toISOString(),
    voltage: +(220 + Math.random() * 10).toFixed(2),
    current: +(5 + Math.random() * 3).toFixed(2),
    tamper: Math.random() < 0.1,
    relay: Math.random() < 0.5,
  });

  const events = Array.from({ length: 20 }, () => generateRandomEvent());

  res.status(200).json(events);
}
