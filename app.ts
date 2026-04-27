import PDFDocument from "pdfkit";
import fs from "fs";
import dayjs from "dayjs";
import sendMail from "./sendMail";

// --- Interfaces (Data Structure) ---
interface CustomerDetails {
  name: string;
  mobile: string;
  address: string;
  accountNo: string;
  billNo: string;
}

interface UsageDetails {
  planName: string;
  dataUsed: string;
  calls: string;
  sms: string;
}

interface Charges {
  monthlyPlan: number;
  extraData: number;
  callsCharge: number;
  smsCharge: number;
  taxPercent: number;
}

// --- Main Function ---
function generateTelecomBill() {
  const doc = new PDFDocument({ margin: 40 });

  doc.pipe(fs.createWriteStream("VI_Telecom_Bill.pdf"));

  // --- Sample Data (You can change dynamically) ---
  const customer: CustomerDetails = {
    name: "Vyshnavi Nani",
    mobile: "9876543210",
    address: "Bangalore, Karnataka, India",
    accountNo: "VI2026001",
    billNo: "BILL789456",
  };

  const usage: UsageDetails = {
    planName: "Unlimited 599 Plan",
    dataUsed: "45 GB",
    calls: "Unlimited",
    sms: "100 SMS/day",
  };

  const charges: Charges = {
    monthlyPlan: 599,
    extraData: 50,
    callsCharge: 0,
    smsCharge: 0,
    taxPercent: 18,
  };

  // --- HEADER ---
  doc.fontSize(20).text("VI TELECOMMUNICATION BILL", { align: "center" });
  doc.fontSize(10).text("Vodafone Idea Ltd.", { align: "center" });
  doc.moveDown();

  // --- CUSTOMER DETAILS ---
  doc.fontSize(12).text(`Customer Name: ${customer.name}`);
  doc.text(`Mobile Number: ${customer.mobile}`);
  doc.text(`Address: ${customer.address}`);
  doc.text(`Account No: ${customer.accountNo}`);
  doc.text(`Bill No: ${customer.billNo}`);
  doc.text(`Bill Date: ${dayjs().format("DD-MM-YYYY")}`);
  doc.text(`Due Date: ${dayjs().add(10, "day").format("DD-MM-YYYY")}`);
  doc.moveDown();

  // --- USAGE DETAILS ---
  doc.fontSize(14).text("Usage Summary", { underline: true });
  doc.fontSize(12);
  doc.text(`Plan: ${usage.planName}`);
  doc.text(`Data Used: ${usage.dataUsed}`);
  doc.text(`Calls: ${usage.calls}`);
  doc.text(`SMS: ${usage.sms}`);
  doc.moveDown();

  // --- CALCULATIONS ---
  const subtotal =
    charges.monthlyPlan +
    charges.extraData +
    charges.callsCharge +
    charges.smsCharge;

  const tax = (subtotal * charges.taxPercent) / 100;
  const total = subtotal + tax;

  // --- BILL CHARGES ---
  doc.fontSize(14).text("Bill Charges", { underline: true });
  doc.fontSize(12);
  doc.text(`Monthly Plan: ₹${charges.monthlyPlan}`);
  doc.text(`Extra Data: ₹${charges.extraData}`);
  doc.text(`Call Charges: ₹${charges.callsCharge}`);
  doc.text(`SMS Charges: ₹${charges.smsCharge}`);
  doc.moveDown();

  doc.text(`Subtotal: ₹${subtotal}`);
  doc.text(`GST (${charges.taxPercent}%): ₹${tax.toFixed(2)}`);
  doc.fontSize(14).text(`Total Amount Due: ₹${total.toFixed(2)}`);

  doc.moveDown();

  // --- FOOTER ---
  doc.fontSize(10).text(
    "Pay your bill on time to avoid service interruption.",
    { align: "center" }
  );
  doc.text("Thank you for choosing VI!", { align: "center" });

  doc.end();
}

// --- Run Function ---
generateTelecomBill();
console.log("✅ VI Telecom bill PDF generated!");
 sendMail();