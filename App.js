const session = require("express-session");
const authRoutes = require("./routes/auth");
const dashboardRoutes = require("./routes/dashboard");
const express = require('express');
const app = express();

// Middleware (optional)
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routing
app.get('/', (req, res) => {
res.send('Halo dari Express!');
});

app.use(session({
  secret: "rahasia-super-aman", // ganti dengan secret kuat
resave: false,
saveUninitialized: true,
}));

app.use("/auth", authRoutes);
app.use("/dashboard", dashboardRoutes);

module.exports = app;
