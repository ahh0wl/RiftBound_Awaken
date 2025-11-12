export const getUser = (req, res) => {
  if (req.session.user) {
    res.json(req.session.user);
  } else {
    res.status(404).json({ message: "Utente non loggato" });
  }
};

export const logout = (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send("Errore durante il logout");
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
};
