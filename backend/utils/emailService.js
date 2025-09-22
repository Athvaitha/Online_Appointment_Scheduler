import nodemailer from 'nodemailer';

// Create transporter
const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send appointment confirmation email
export const sendAppointmentConfirmation = async (userEmail, appointmentDetails) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: 'Appointment Confirmation',
      html: `
        <h2>Appointment Confirmed</h2>
        <p>Your appointment has been successfully booked.</p>
        <h3>Appointment Details:</h3>
        <p><strong>Service:</strong> ${appointmentDetails.serviceName}</p>
        <p><strong>Date:</strong> ${appointmentDetails.date}</p>
        <p><strong>Time:</strong> ${appointmentDetails.time}</p>
        <p><strong>Provider:</strong> ${appointmentDetails.providerName}</p>
        <p><strong>Location:</strong> ${appointmentDetails.location || 'Online'}</p>
        <br>
        <p>Thank you for choosing our service!</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Confirmation email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

// Send appointment reminder
export const sendAppointmentReminder = async (userEmail, appointmentDetails) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: 'Appointment Reminder',
      html: `
        <h2>Appointment Reminder</h2>
        <p>This is a reminder for your upcoming appointment.</p>
        <h3>Appointment Details:</h3>
        <p><strong>Service:</strong> ${appointmentDetails.serviceName}</p>
        <p><strong>Date:</strong> ${appointmentDetails.date}</p>
        <p><strong>Time:</strong> ${appointmentDetails.time}</p>
        <p><strong>Provider:</strong> ${appointmentDetails.providerName}</p>
        <br>
        <p>Please arrive on time for your appointment.</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Reminder email sent successfully');
  } catch (error) {
    console.error('Error sending reminder email:', error);
  }
};