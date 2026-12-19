const statusEl = document.getElementById("status");
const connectButton = document.getElementById("connect");
const clock = document.getElementById("clock");
const vmMessage = document.getElementById("vm-message");

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString([], {
    hour: "2-digit", minute: "2-digit"
  });
}

async function checkServer() {
  try {
    const response = await fetch("/health");
    if (!response.ok) throw new Error("Server unavailable");
    await response.json();
    statusEl.textContent = "● SERVER ONLINE";
    statusEl.style.color = "#54e99b";
  } catch {
    statusEl.textContent = "● SERVER OFFLINE";
  }
}

connectButton.addEventListener("click", async () => {
  connectButton.disabled = true;
  connectButton.textContent = "CHECKING…";
  try {
    const response = await fetch("/vm-status");
    const data = await response.json();
    vmMessage.textContent = data.connected ? "Android VM connected" : data.message;
  } catch {
    vmMessage.textContent = "Could not reach the server.";
  } finally {
    connectButton.disabled = false;
    connectButton.textContent = "CHECK VM CONNECTION";
  }
});

updateClock();
setInterval(updateClock, 1000);
checkServer();
