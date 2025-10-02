   let is24HourFormat = true;

    function updateClock() {
      const now = new Date();

      let hours = now.getHours();
      let minutes = now.getMinutes();
      let seconds = now.getSeconds();
      let ampm = "";

      if (!is24HourFormat) {
        ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12; // 0 ko 12 me convert karo
      }

      // Leading zeros
      hours = hours < 10 ? "0" + hours : hours;
      minutes = minutes < 10 ? "0" + minutes : minutes;
      seconds = seconds < 10 ? "0" + seconds : seconds;

      // Time update
      document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds} ${ampm}`;

      // Date update
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      document.getElementById("date").textContent = `${year}-${month}-${day}`;
    }

    // Toggle Button
    document.getElementById("toggleBtn").addEventListener("click", () => {
      is24HourFormat = !is24HourFormat;
      document.getElementById("toggleBtn").textContent = is24HourFormat
        ? "Switch to 12-Hour"
        : "Switch to 24-Hour";
      updateClock();
    });

    setInterval(updateClock, 1000);
    updateClock();