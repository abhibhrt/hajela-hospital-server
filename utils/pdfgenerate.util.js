// appointment-pdf.js
import puppeteer from 'puppeteer';

export async function generateAppointmentPDF(data) {
    const { name, phone, email, date, type } = data;

    const formattedDate = new Date(date).toLocaleString('en-IN', {
        dateStyle: 'full',
    });

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.setViewport({ width: 794, height: 1123 });

    const html = `
  <!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Source+Sans+Pro:wght@300;400;600&display=swap');

        html,
        body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            font-family: 'Source Sans Pro', sans-serif;
            color: #2c3e50;
        }

        .container {
            width: 100%;
            height: 100%;
            background: white;
            padding: 20px 30px;
            box-sizing: border-box;
            position: relative;
        }

        .watermark {
            position: absolute;
            top: 70%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 70px;
            font-weight: bold;
            color: rgba(91, 109, 127, 0.1);
            font-family: 'Playfair Display', serif;
            white-space: nowrap;
            pointer-events: none;
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            border-bottom: 3px solid #3498db;
            padding-bottom: 15px;
        }

        .doctor-info {
            flex: 1;
        }

        .logo-title {
            display: flex;
            align-items: center;
            margin-bottom: 5px;
            gap: 5px;
        }

        .doctor-name {
            font-family: 'Playfair Display', serif;
            font-size: 28px;
            font-weight: 700;
            color: #2c3e50;
            margin: 0 0 5px 0;
        }

        .doctor-title {
            font-size: 12px;
            color: #7f8c8d;
            font-weight: 600;
            margin: 0 0 5px 5px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .logo-main {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            vertical-align: middle;
            margin-bottom: 5px;
        }

        .badge {
            background: linear-gradient(135deg, #3498db, #2980b9);
            color: white;
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            display: inline-block;
        }

        .hospital-info {
            text-align: right;
            flex: 1;
        }

        .hospital-name {
            font-size: 18px;
            font-weight: 600;
            color: #2c3e50;
            margin: 0 0 8px 0;
        }

        .hospital-address {
            font-size: 14px;
            color: #7f8c8d;
            line-height: 1.4;
            margin: 0 0 8px 0;
        }

        .contact-info {
            font-size: 13px;
            color: #3498db;
            font-weight: 600;
        }

        .appointment-section {
            background: #f0f0f0;
            padding: 15px;
        }

        .section-title {
            font-family: 'Playfair Display', serif;
            font-size: 22px;
            color: #2c3e50;
            margin-bottom: 25px;
            font-weight: 600;
        }

        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px 30px;
            margin-bottom: 20px;
        }

        .label {
            font-weight: 600;
            color: #34495e;
            display: block;
            margin-bottom: 5px;
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .value {
            color: #2c3e50;
            font-size: 15px;
            border-bottom: 1px solid #ecf0f1;
            padding-bottom: 4px;
        }

        .treatment-badge {
            background: #e8f4fc;
            color: #3498db;
            padding: 6px 12px;
            border-radius: 6px;
            font-weight: 600;
            font-size: 14px;
            display: inline-block;
        }

        .services {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin: 20px 0;
        }

        .service-tag {
            background: #f1f8e9;
            color: #689f38;
            padding: 4px 12px;
            border-radius: 15px;
            font-size: 12px;
            font-weight: 600;
        }
        .additional-notes {
            margin-top: 5px;
            border-top: 1px solid #cececeff;
            padding-top: 5px;
            width: 100%;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="watermark">DR. SUPRIYA HAJELA</div>

        <div class="header">
            <div class="doctor-info">
                <div class="logo-title"><img src="https://hajela-hospital.vercel.app/_next/image?url=%2Flogo.jpeg&w=96&q=75"
                        alt="Dr. Supriya Hajela" class="logo-main">
                    <h1 class="doctor-name"> Dr. Supriya Hajela </h1>
                </div>
                <p class="doctor-title">Consultant Gynecologist & IVF Specialist</p>
                <div class="badge">Award-winning IVF & Fertility Specialist</div>
            </div>

            <div class="hospital-info">
                <h2 class="hospital-name">Hajela Hospital</h2>
                <p class="hospital-address">
                    Geetanjali Complex, Kotra Sultanabad<br>
                    Bhopal, Madhya Pradesh - 462001
                </p>
                <div class="contact-info">
                    +91 9845451541 • hajelahospital@gmail.com
                </div>
            </div>
        </div>

        <div class="appointment-section">
            <h2 class="section-title">Appointment Confirmation</h2>
            <div class="info-grid">
                <div><span class="label">Patient Name</span>
                    <div class="value">Mr./Ms. ${name}</div>
                </div>
                <div><span class="label">Contact Number</span>
                    <div class="value">${phone}</div>
                </div>
                <div><span class="label">Email Address</span>
                    <div class="value">${email}</div>
                </div>
                <div><span class="label">Appointment Date</span>
                    <div class="value">${formattedDate}</div>
                </div>
            </div>
            <div>
                <span class="label">Treatment Type</span>
                <div class="value"><span class="treatment-badge">${type.toUpperCase()}</span></div>
            </div>
        </div>

        <div class="services">
            <span class="service-tag">Fertility Assessment</span>
            <span class="service-tag">IUI Services</span>
            <span class="service-tag">Embryo Freezing</span>
            <span class="service-tag">PCOS Treatment</span>
            <span class="service-tag">Male Infertility</span>
        </div>
        <div class="additional-notes">
            <span class="label">Notes Here...</span>
        </div>
    </div>
</body>
</html>
  `;

    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    await browser.close();
    return pdfBuffer;
}