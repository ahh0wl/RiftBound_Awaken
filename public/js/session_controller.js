export async function getUserData() {
      let user = JSON.parse(sessionStorage.getItem("user")); // Verifica se i dati sono nel sessionStorage

      if (!user) { // Se i dati non sono presenti nel sessionStorage, fai la richiesta API
        try {
          const response = await fetch("/api/user");
          if (!response.ok) {
            // Se l'utente non è loggato, mostra un messaggio di errore
            document.getElementById("user-info").innerHTML = '<p>Non sei loggato. </p>';
            return;
          }
          user = await response.json(); // Ottieni i dati dell'utente dalla risposta
          // Salva i dati nel sessionStorage
          sessionStorage.setItem("user", JSON.stringify(user)); // Memorizza i dati in sessionStorage
        } catch (error) {
          console.error("Errore durante il recupero dei dati dell'utente:", error);
          document.getElementById("user-info").innerHTML = "<p>Si è verificato un errore durante il recupero dei dati dell'utente.</p>";
          return;
        }
      }

      // Una volta che abbiamo i dati dell'utente (sia dal sessionStorage o dalla richiesta)
      document.getElementById("user-info").innerHTML = `
        <img src="https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png" width="50" height="50" alt="${user.username}">
        <p>${user.username}</p>
      `;
    }

export function logout() {
    // Effettua una richiesta GET al server per fare il logout
    fetch('/logout', {
      method: 'GET',
      credentials: 'same-origin' // Assicurati che i cookie della sessione siano inviati
    })
    .then(response => {
      if (response.ok) {
        // Rimuovi i dati dalla sessionStorage o localStorage se presente
        sessionStorage.removeItem('user');
        // Ricarica la pagina per applicare il logout
        window.location.href = '/'; // Redirige l'utente alla home o alla pagina di login
      } else {
        alert("Errore durante il logout");
      }
    })
    .catch(err => {
      console.error("Errore durante la richiesta di logout:", err);
      alert("Errore durante il logout");
    });
  }

