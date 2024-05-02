import sendgrid from "@sendgrid/mail"
const APIKey = process.env.SENDGRID_API_KEY || ""
sendgrid.setApiKey(APIKey);

export default function Contact(req: any, res: any) {
    const body = JSON.parse(req.body)
    const message = `
    Name: ${body.name}\r\n
    Email: ${body.email}\r\n
    Phone number: ${body.phoneNumber}\r\n
    Message: ${body.message}
    `
    const data = {
        to: process.env.RECEIVER_EMAIL || "hello@mediux.co.za",
        from: process.env.SENDER_EMAIL || "hello@mediux.co.za",
        subject: `New message from ${body.name}`,
        text: message,
        html: message.replace(/\r\n/g, '<br />'),
    };
    sendgrid.send(data).then(() => {
        res.status(200).json({ status: 'OK' });
    }).catch((err) => {
        res.status(err.code).json({ message: `Something went wrong ${err}` })
    })
}