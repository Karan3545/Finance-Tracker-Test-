const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    let transporter;

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        const authConfig = {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        };
        
        if (process.env.EMAIL_SERVICE) {
            transporter = nodemailer.createTransport({
                service: process.env.EMAIL_SERVICE,
                auth: authConfig,
            });
        } else {
            transporter = nodemailer.createTransport({
                host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
                port: process.env.EMAIL_PORT || 587,
                auth: authConfig,
            });
        }
    } else {
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });
    }

    const mailOptions = {
        from: '"Finance Tracker" <noreply@financetracker.com>',
        to: options.email,
        subject: options.subject,
        text: options.message,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Message sent: %s', info.messageId);
    let previewUrl = null;
    if (!process.env.EMAIL_USER || process.env.EMAIL_HOST === 'smtp.ethereal.email' || !process.env.EMAIL_HOST) {
        previewUrl = nodemailer.getTestMessageUrl(info);
        console.log('Preview URL: %s', previewUrl);
    }
    return previewUrl;
};

module.exports = sendEmail;
