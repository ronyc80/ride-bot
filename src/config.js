require("dotenv").config();

module.exports = {
  myPhone: process.env.MY_PHONE,
  groupId: process.env.GROUP_ID,
  testMode: process.env.TEST_MODE === "true",
  clubName: process.env.CLUB_NAME || "NYCC",
  timezone: process.env.TIMEZONE || "Asia/Jerusalem"
};