const birthdays = require("../data/birthdays.json");
const config = require("./config");

const MONTHS = [
  "ינואר",
  "פברואר",
  "מרץ",
  "אפריל",
  "מאי",
  "יוני",
  "יולי",
  "אוגוסט",
  "ספטמבר",
  "אוקטובר",
  "נובמבר",
  "דצמבר"
];

function getCurrentMonthName() {
  return MONTHS[new Date().getMonth()];
}

function buildBirthdayMessage(monthName = getCurrentMonthName()) {
  const people = birthdays[monthName] || [];

  if (people.length === 0) {
    return `🎂 אין ילידי חודש ${monthName}.`;
  }

  const names = people
    .map(person => `🥳 ${person.name}`)
    .join("\n");

  return [
    `🚴‍♂️ בוקר טוב רוכבי ${config.clubName}!`,
    ``,
    `פותחים את חודש ${monthName} עם איחולים לחברי הקבוצה שחוגגים יום הולדת 🎉`,
    ``,
    names,
    ``,
    `מאחלים לכם בריאות, רכיבות בטוחות, רגליים חזקות, עליות קצרות וירידות ארוכות 😄🚴`,
    ``,
    `מזל טוב מכל החברים ב-${config.clubName}! 🎂`
  ].join("\n");
}

module.exports = {
  MONTHS,
  getCurrentMonthName,
  buildBirthdayMessage
};
