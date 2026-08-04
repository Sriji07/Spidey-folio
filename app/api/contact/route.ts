import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();

        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const subject = formData.get("subject") as string;
        const message = formData.get("message") as string;

        const attachment = formData.get("attachment") as File | null;

        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { message: "All fields are required." },
                { status: 400 }
            );
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.verify();

        const mailOptions: nodemailer.SendMailOptions = {
            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `📩 ${subject}`,
            html: `
        <div style="font-family:Arial,sans-serif;padding:20px">
          <h2>🕷 New Spider Society Transmission</h2>

          <p><strong>Agent:</strong> ${name}</p>

          <p><strong>Email:</strong> ${email}</p>

          <p><strong>Mission:</strong> ${subject}</p>

          <hr/>

          <p style="white-space:pre-line">
            ${message}
          </p>
        </div>
      `,
        };

        if (attachment && attachment.size > 0) {
            const buffer = Buffer.from(await attachment.arrayBuffer());

            mailOptions.attachments = [
                {
                    filename: attachment.name,
                    content: buffer,
                    contentType: attachment.type,
                },
            ];
        }

        await transporter.sendMail(mailOptions);

        return NextResponse.json(
            { message: "Email sent successfully." },
            { status: 200 }
        );
    } catch (error) {
        console.error("Mail Error:", error);

        return NextResponse.json(
            {
                message:
                    error instanceof Error
                        ? error.message
                        : "Unknown error occurred.",
            },
            { status: 500 }
        );
    }
}