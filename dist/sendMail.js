"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const nodemailer_1 = __importDefault(require("nodemailer"));
function sendMail() {
    return __awaiter(this, void 0, void 0, function* () {
        const transporter = nodemailer_1.default.createTransport({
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
                    path: "D:\\KMEdTech\\js-basic\\task\\VI_Telecom_Bill.pdf" // 👉 your generated PDF file
                }
            ]
        };
        yield transporter.sendMail(mailOptions);
        console.log("✅ Email sent successfully!");
    });
}
exports.default = sendMail;
