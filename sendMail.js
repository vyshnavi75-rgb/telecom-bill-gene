"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const nodemailer_1 = __importDefault(require("nodemailer"));
async function sendMail() {
    const transporter = nodemailer_1.default.createTransport({
        service: "gmail",
        auth: {
            user: "nanivyshnavi5@gmail.com", 
            pass: "xhpqrxrmnfbckdnk" 
    });
    const mailOptions = {
        from: "nanivyshnavi5@gmail.com",
        to: "babluffyt@gmail.com", // 
        subject: "Your Telecom Bill",
        text: `
Dear Customer,

Your telecom bill is attached.

Thank you!
    `,
        attachments: [
            {
                filename: "VI_Telecom_Bill.pdf",
                path: "D:\\KMEdTech\\js-basic\\task\\VI_Telecom_Bill.pdf" // 👉 your generated PDF file
            }
        ]
    };
    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully!");
}
exports.default = sendMail;
//# sourceMappingURL=sendMail.js.map