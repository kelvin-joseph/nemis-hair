require("dotenv").config();
const { sendBookingConfirmation } = require("./src/services/email.service");

// Fake booking object that mirrors what the real controller sends
const fakeBooking = {
  user: {
    name: "Adaeze Okonkwo",
    email: "kelvinahmodu@gmail.com", // ✏️ put your own email here
  },
  stylist: {
    name: "Nemi Adeyemi",
  },
  service: {
    name: "Balayage",
    price: 18000,
    duration: 180,
  },
  dateTime: new Date(Date.now() + 86400000).toISOString(), // tomorrow
  notes: "Please use ammonia-free dye",
};

sendBookingConfirmation(fakeBooking)
  .then(() => console.log("✅ Test done — check your inbox and spam folder"))
  .catch((err) => console.error("❌ Failed:", err));
