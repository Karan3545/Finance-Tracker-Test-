const sendEmail = require('./utils/sendEmail');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

async function testEmailFeature() {
    try {
        console.log("=== STARTING EMAIL TEST ===");
        const previewUrl = await sendEmail({
            email: "test@user.com",
            subject: 'Test Subject',
            message: 'This is a test message to verify Ethereal is working.'
        });
        console.log("=== EMAIL SENT SUCCESSFULLY ===");
        console.log("Preview URL is:", previewUrl);
    } catch (error) {
        console.error("=== ERROR SENDING EMAIL ===");
        console.error(error.message);
        console.error(error.stack);
    }
}

testEmailFeature();
