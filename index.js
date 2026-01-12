const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true
    }
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('BOT CONECTADO');
});

client.on('message', message => {
    const text = message.body.toLowerCase();

    if (text === 'hola') {
        message.reply(
            'Hola 👋\n\n' +
            '1 - Lista de precios\n' +
            '2 - Catálogo\n' +
            '3 - Horarios de atención\n' +
            '4 - Hablar con un humano'
        );
    }

    if (text === '1') {
        message.reply(
            '📄 Lista de precios:\n' +
            'https://drive.google.com/drive/folders/1JY3vF343qdt-nk4RgngcP1wlRfbBxtT0?usp=drive_link'
        );
    }

    if (text === '2') {
        message.reply(
            '📄 Catálgo:\n' +
            'https://drive.google.com/drive/folders/1IZuNc_K1Ag7WnhYWfqmHktKVFD6VmOLi?usp=drive_link'
        );
    }

    if (text === '3') {
        message.reply(
            '🕒 Horarios:\n' +
            'Lunes a Viernes de 9 a 18 hs'
        );
    }

    if (text === '4') {
        message.reply(
            'Un asesor te responderá a la brevedad al siguiente número:\nSu nombre es Walter\n'+
            '3416016440'
        );
    }
});

client.initialize();
