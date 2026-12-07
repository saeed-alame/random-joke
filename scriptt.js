fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode")
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    if (data.error) {
      throw new Error(data.message);
    }
    console.log("Setup:", data.setup);
    console.log("Punchline:", data.delivery);
  })
  .catch(error => {
    console.error("Could not fetch joke:", error.message);
  });