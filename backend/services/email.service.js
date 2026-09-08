let sendOTPEmail = async ({ email, otp, expiresAt }) => {
    expiresAt = new Date(expiresAt);

    expiresAt = expiresAt.toLocaleTimeString("en-IN", {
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
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                service_id: process.env.EMAILJS_SERVICE_ID,
                template_id: process.env.EMAILJS_TEMPLATE_ID,
                user_id: process.env.EMAILJS_PUBLIC_KEY,
                accessToken: process.env.EMAILJS_PRIVATE_KEY,

                template_params: {
                    email: email,
                    otp: otp,
                    expiresAt: expiresAt
                }
            })
        }
    );

    let result = await response.text();

    console.log("STATUS:", response.status);
    console.log("RESPONSE:", result);

    if (!response.ok) {
        throw new Error(`EmailJS failed: ${response.status} - ${result}`);
    }

    return result;
};

module.exports = sendOTPEmail;

module.exports = sendOTPEmail;