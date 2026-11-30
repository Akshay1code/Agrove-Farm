const AppError = require('../../utils/AppError.js');

const sendEmail = async ({ templateId, templateParams, missingConfigMessage }) => {
    if (!process.env.EMAILJS_SERVICE_ID || !templateId || !process.env.EMAILJS_PUBLIC_KEY) {
        throw new AppError(missingConfigMessage, 500);
    }

    const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "origin": "http://localhost"
            },
            body: JSON.stringify({
                service_id: process.env.EMAILJS_SERVICE_ID,
                template_id: templateId,
                user_id: process.env.EMAILJS_PUBLIC_KEY,
                accessToken: process.env.EMAILJS_PRIVATE_KEY,
                template_params: templateParams
            })
        }
    );

    const result = await response.text();

    console.log("STATUS:", response.status);
    console.log("RESPONSE:", result);

    if (!response.ok) {
        throw new AppError(`EmailJS failed (${response.status}): ${result}`, 502);
    }

    return result;
};

let sendOTPEmail = async ({ email, otp, expiresAt }) => {
    const formattedExpiry = new Date(expiresAt).toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    return sendEmail({
        templateId: process.env.EMAILJS_TEMPLATE_ID,
        missingConfigMessage: "Email service configuration missing. Please set EMAILJS_TEMPLATE_ID and other EMAILJS variables in backend/.env",
        templateParams: { email, to_email: email, otp, expiresAt: formattedExpiry }
    });
};

let sendUsernameEmail = async ({ name, email, username }) => sendEmail({
    templateId: process.env.EMAILJS_USERNAME_TEMPLATE_ID,
    missingConfigMessage: "Username email configuration missing. Please set EMAILJS_USERNAME_TEMPLATE_ID and other EMAILJS variables in backend/.env",
    templateParams: { name, email, to_email: email, username }
});

module.exports = { sendOTPEmail, sendUsernameEmail };
