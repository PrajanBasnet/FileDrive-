require("dotenv").config();
const express = require("express");
const session = require("express-session");
const path = require("path");
const authRoute = require("./routes/authRoute");
const dashboardRoute = require("./routes/dashboardRoute.js");
const fileRoute = require("./routes/fileRoute.js");

const passport = require("passport");
require("./lib/passport.js");

const pgSession = require("connect-pg-simple")(session);
const { Pool } = require("pg");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    store: new pgSession({
      pool,
      createTableIfMissing:true
    }),
    secret: "ChandanSir",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 },
  })
);
app.use(passport.initialize());
app.use(passport.session());

app.use("/api/auth", authRoute);
app.use("/api", dashboardRoute);
app.use('/api',fileRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
