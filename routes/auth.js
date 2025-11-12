import express from "express";
import fetch from "node-fetch";
import pool from "../db.js";

const router = express.Router();

const CLIENT_ID = "1435702459317223494";
const CLIENT_SECRET = "WWBtUS1oSFziu_0wi8-6Nqb7S3NK3G0h";
const REDIRECT_URI = "http://localhost:3000/loginresults";

router.get("/login", (req, res) => {
  const url = `https://discord.com/api/oauth2/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_type=code&scope=identify`;
  res.redirect(url);
});

router.get("/loginresults", async (req, res) => {
  const code = req.query.code;
  //console.log("CODE:", code);

  const data = new URLSearchParams({
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    grant_type: "authorization_code",
    code,
    redirect_uri: REDIRECT_URI,
    scope: "identify"
  });

  const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST",
    body: data,
    headers: { "Content-Type": "application/x-www-form-urlencoded" }
  });
  const token = await tokenResponse.json();
  /*console.log("TOKEN RESPONSE STATUS:", tokenResponse.status);
    console.log("TOKEN RAW:", token);*/
  const userResponse = await fetch("https://discord.com/api/users/@me", {
    headers: { Authorization: `Bearer ${token.access_token}` }
  });
  
  const user = await userResponse.json();

  await pool.query(
  `INSERT INTO users (id, "name")
   VALUES ($1, $2)
   ON CONFLICT (id)
   DO UPDATE SET "name" = EXCLUDED."name"`,
  [user.id, user.username]
);

  /*console.log("USER RESPONSE STATUS:", userResponse.status);
  console.log("USER RAW:", user);*/

  req.session.user = user;
  //console.log("name:", user.username);
  res.redirect('/');

});

export default router;
