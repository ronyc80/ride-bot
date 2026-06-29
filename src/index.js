const config = require("./config");
const whatsapp = require("./whatsappService");
const birthdayService = require("./birthdayService");

function getTargetJid() {
  if (config.testMode) {
    return `${config.myPhone}@s.whatsapp.net`;
  }

  return config.groupId;
}

async function main() {
  const monthArg = process.argv.find(arg => arg.startsWith("--month="));
  const month = monthArg ? monthArg.split("=")[1] : undefined;

  const message = birthdayService.buildBirthdayMessage(month);
  const targetJid = getTargetJid();

  console.log("Target:", config.testMode ? "ME" : "GROUP");
  console.log("Month:", month || birthdayService.getCurrentMonthName());
  console.log("\nMessage preview:\n");
  console.log(message);
  console.log("\nConnecting to WhatsApp...");

  await whatsapp.connect();
  await whatsapp.sendMessage(targetJid, message);

  console.log("✅ Message sent");
  process.exit(0);
}

main().catch(error => {
  console.error("❌ Error:", error);
  process.exit(1);
});