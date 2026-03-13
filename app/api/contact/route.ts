import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const formData = await req.formData();

        const name = formData.get('name') as string;
        const email = formData.get('email') as string;
        const phone = formData.get('phone') as string;
        const location = formData.get('location') as string;
        const degree = formData.get('degree') as string;
        const fieldOfStudy = formData.get('fieldOfStudy') as string;
        const linkedin = formData.get('linkedin') as string;
        const experience = formData.get('experience') as string;
        const role = formData.get('role') as string;
        const portfolio = formData.get('portfolio') as string;
        const fitReason = formData.get('fitReason') as string;
        const salaryExpectation = formData.get('salaryExpectation') as string;

        const resumeFile = formData.get('resume') as File | null;

        if (!name || !email || !role || !resumeFile) {
            return NextResponse.json({ error: 'Missing required fields or resume document.' }, { status: 400 });
        }

        // Convert the uploaded file to a buffer for nodemailer attachment
        const arrayBuffer = await resumeFile.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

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
            subject: `New Career Application: ${name} - ${role}`,
            text: `
Name: ${name}
Email: ${email}
Phone: ${phone || 'N/A'}
Location: ${location || 'N/A'}
Degree: ${degree || 'N/A'}
Field of Study: ${fieldOfStudy || 'N/A'}
LinkedIn: ${linkedin || 'N/A'}
Preferred Role: ${role}
Portfolio: ${portfolio || 'N/A'}
Expected Salary: ${salaryExpectation || 'N/A'}

Previous Experience:
${experience || 'N/A'}

Reason for fit:
${fitReason || 'N/A'}
      `,
            html: `
        <h2>New Career Application</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Location:</strong> ${location || 'N/A'}</p>
        <p><strong>Degree:</strong> ${degree || 'N/A'}</p>
        <p><strong>Field of Study:</strong> ${fieldOfStudy || 'N/A'}</p>
        <p><strong>LinkedIn:</strong> <a href="${linkedin}">${linkedin || 'N/A'}</a></p>
        <p><strong>Preferred Role:</strong> ${role}</p>
        <p><strong>Portfolio:</strong> <a href="${portfolio}">${portfolio || 'N/A'}</a></p>
        <p><strong>Expected Salary:</strong> ${salaryExpectation || 'N/A'}</p>
        
        <h3>Previous Experience:</h3>
        <p>${experience ? experience.replace(/\n/g, '<br/>') : 'N/A'}</p>
        
        <h3>Reason for fit:</h3>
        <p>${fitReason ? fitReason.replace(/\n/g, '<br/>') : 'N/A'}</p>
      `,
            attachments: [
                {
                    filename: resumeFile.name,
                    content: buffer,
                    contentType: resumeFile.type,
                }
            ]
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json({ success: true, message: 'Application submitted successfully' }, { status: 200 });
    } catch (error) {
        console.error('Detailed error sending career application email:', {
            error,
            message: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined
        });
        return NextResponse.json({ 
            error: 'Failed to send email', 
            details: error instanceof Error ? error.message : 'Unknown error' 
        }, { status: 500 });
    }
}
