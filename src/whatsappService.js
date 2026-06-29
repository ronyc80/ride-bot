const {
  default: makeWASocket,
  useMultiFileAuthState
} = require("@whiskeysockets/baileys");

const qrcode = require("qrcode-terminal");

class WhatsAppService {

  constructor() {
    this.sock = null;
  }

  async connect() {

    const { state, saveCreds } =
      await useMultiFileAuthState("auth");

    this.sock = makeWASocket({
      auth: state,
      printQRInTerminal: false
    });

    this.sock.ev.on("creds.update", saveCreds);

    return new Promise(resolve => {

      this.sock.ev.on("connection.update", ({ connection, qr }) => {

        if (qr) {
          qrcode.generate(qr, { small: true });
        }

        if (connection === "open") {
          console.log("✅ WhatsApp Connected");
          resolve();
        }

      });

    });

  }

  async sendMessage(jid, text) {
    return this.sock.sendMessage(jid, { text });
  }

}

module.exports = new WhatsAppService();
