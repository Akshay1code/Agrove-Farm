const AppError = require('../../utils/AppError.js');

let sendOTPEmail = async ({ email, otp, expiresAt }) => {
    if (!process.env.EMAILJS_SERVICE_ID || !process.env.EMAILJS_TEMPLATE_ID || !process.env.EMAILJS_PUBLIC_KEY) {
        throw new AppError("Email service configuration missing. Please set EMAILJS variables in backend/.env", 500);
    }

    const formattedExpiry = new Date(expiresAt).toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    let response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "origin": "http://localhost"
            },
            body: JSON.stringify({
                service_id: process.env.EMAILJS_SERVICE_ID,
                template_id: process.env.EMAILJS_TEMPLATE_ID,
                user_id: process.env.EMAILJS_PUBLIC_KEY,
                accessToken: process.env.EMAILJS_PRIVATE_KEY,

                template_params: {
                    email: email,
                    to_email: email,
                    otp: otp,
                    expiresAt: formattedExpiry
                }
            })
        }
    );

    let result = await response.text();

    console.log("STATUS:", response.status);
    console.log("RESPONSE:", result);

    if (!response.ok) {
        throw new AppError(`EmailJS failed (${response.status}): ${result}`, 502);
    }

    return result;
};

module.exports = sendOTPEmail;
