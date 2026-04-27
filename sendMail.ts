import nodemailer from "nodemailer";

async function sendMail() {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "nanivyshnavi5@gmail.com",       
      pass: "xhpqrxrmnfbckdnk"         
    }
  });

  const mailOptions = {
    from: "nanivyshnavi5@gmail.com",
    to: "babluffyt@gmail.com",           
    subject: "Your Telecom Bill",

    text: `
Dear Customer,

Your telecom bill is attached.

Thank you!
    `,

    attachments: [
      {
        filename: "VI_Telecom_Bill.pdf",
        path: "D:\\KMEdTech\\js-basic\\task\\VI_Telecom_Bill.pdf"   // 👉 your generated PDF file
      }
    ]
  };

  await transporter.sendMail(mailOptions);
  console.log("✅ Email sent successfully!");
}

export default sendMail;