export async function getUserData() {
  let user = JSON.parse(sessionStorage.getItem("user"));
  if (!user) {
    try {
      const response = await fetch("/api/user");
      if (!response.ok) {
        document.getElementById("user-info").innerHTML = '<p>Non sei loggato.</p>';
        return;
      }
      user = await response.json();
      sessionStorage.setItem("user", JSON.stringify(user));
    } catch (error) {
      console.error("Errore durante il recupero dei dati:", error);
      return;
    }
  }

  document.getElementById("user-info").innerHTML = `
    <img src="https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png" width="50" height="50">
    <p>${user.username}</p>
  `;
}

export function logout() {
  fetch('/api/logout', { method: 'GET', credentials: 'same-origin' })
    .then(response => {
      if (response.ok) {
        sessionStorage.removeItem('user');
        window.location.href = '/';
      }
    })
    .catch(err => console.error("Errore logout:", err));
}
