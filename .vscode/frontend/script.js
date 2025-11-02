// frontend (script.js)
document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ Page fully loaded");

  const form = document.getElementById("plantForm");
  if (!form) {
    console.error("❌ Could not find #plantForm");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    console.log("✅ Form submit event triggered!");

    // Prompt user for recipient
    const recipient = prompt("Who do you want to send this plant report to? (Enter phone number or name)");
    if (!recipient) {
      alert("Cancelled: no recipient entered.");
      return;
    }

    // Example message
    const message = `🌿 Your plant health report is ready! Image uploaded successfully for analysis.`;

    try {
      const response = await fetch("http://localhost:3000/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, recipient }),
      });

      if (response.ok) {
        alert(`✅ Message sent to ${recipient} successfully!`);
      } else {
        alert("⚠️ Failed to send message. Check your Bun backend.");
      }
    } catch (error) {
      console.error("❌ Error sending message:", error);
      alert("An error occurred while sending the message.");
    }
  });
});