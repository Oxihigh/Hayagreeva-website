import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const {
            organizationName,
            partnershipType,
            contactName,
            email,
            phone,
            website,
            location,
            interestDescription,
            goals,
            preferredContact
        } = body;

        if (!organizationName || !partnershipType || !contactName || !email || !phone || !website || !location || !interestDescription || !preferredContact) {
            return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            debug: true, // Enable debug output
            logger: true, // Log to console
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send application to the administrator's email
            replyTo: email,
            subject: `New Partnership Inquiry: ${organizationName} - ${partnershipType}`,
            text: `
Organization: ${organizationName}
Type: ${partnershipType}
Contact Person: ${contactName}
Email: ${email}
Phone: ${phone}
Website: ${website}
Location: ${location}
Preferred Contact: ${preferredContact}

Partnership Interest Description:
${interestDescription}

Specific Goals/Expectations:
${goals || 'N/A'}
      `,
            html: `
        <h2>New Partnership Inquiry</h2>
        <p><strong>Organization Name:</strong> ${organizationName}</p>
        <p><strong>Partnership Type:</strong> ${partnershipType}</p>
        <p><strong>Contact Person's Name:</strong> ${contactName}</p>
        <p><strong>Email Address:</strong> ${email}</p>
        <p><strong>Phone Number:</strong> ${phone}</p>
        <p><strong>Website:</strong> <a href="${website}">${website}</a></p>
        <p><strong>Location:</strong> ${location}</p>
        <p><strong>Preferred Contact Method:</strong> ${preferredContact}</p>
        
        <h3>Brief Description of Partnership Interest:</h3>
        <p>${interestDescription ? interestDescription.replace(/\n/g, '<br/>') : 'N/A'}</p>
        
        <h3>Specific Goals or Expectations:</h3>
        <p>${goals ? goals.replace(/\n/g, '<br/>') : 'N/A'}</p>
      `
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json({ success: true, message: 'Partnership inquiry submitted successfully' }, { status: 200 });
    } catch (error) {
        console.error('Detailed error sending partnership inquiry:', {
            error,
            message: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined
        });
        return NextResponse.json({ 
            error: 'Failed to send inquiry', 
            details: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
