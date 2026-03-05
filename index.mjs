import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

const ses = new SESClient({ region: process.env.AWS_REGION });

export const handler = async (e) => {
  try {
    const body = e?.body ? JSON.parse(e.body) : {};
    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const message = (body.message || "").trim();

    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ ok: false, error: "name, email, message are required." }),
      };
    }

    const from = process.env.FROM_EMAIL;
    const to = process.env.TO_EMAIL;

    if (!from || !to) {
      return {
        statusCode: 500,
        body: JSON.stringify({ ok: false, error: "Missing FROM_EMAIL or TO_EMAIL env." }),
      };
    }

    const subject = `Contact from ${name}.`;
    const text = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`;

    await ses.send(
      new SendEmailCommand({
        Source: from,
        Destination: { ToAddresses: [to] },
        Message: {
          Subject: { Data: subject },
          Body: { Text: { Data: text } },
        },
        ReplyToAddresses: [email],
      }),
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true }),
    };
  } catch (err) {
    console.log("SES send error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, error: "Failed to send email." }),
    };
  }
};
