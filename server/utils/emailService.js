const nodemailer = require("nodemailer");

// Replace with your email credentials
const transporter = nodemailer.createTransport({
  service: "Gmail", // or any other email service
  auth: {
    user: "usamarajput531@gmail.com",
    pass: "hyox hipa epwv nmdt", // or app password for Gmail
  },
});

// Email Verification - NEW FUNCTION
const sendEmailVerification = async (to, verificationToken, userName) => {
  try {
    const verificationUrl = `http://localhost:3000/verify-email/${verificationToken}`;
    
    const mailOptions = {
      from: '"Finewood Furniture" <usamarajput531@gmail.com>',
      to: to,
      subject: "Verify Your Email Address",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #333; text-align: center; margin-bottom: 30px;">
              Welcome to Finewood Furniture!
            </h2>
            
            <p style="color: #666; font-size: 16px; line-height: 1.6;">
              Hello ${userName},
            </p>
            
            <p style="color: #666; font-size: 16px; line-height: 1.6;">
              Thank you for registering with Finewood Furniture. To complete your registration and activate your account, please verify your email address by clicking the button below:
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" 
                 style="background-color: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                Verify Email Address
              </a>
            </div>
            
            <p style="color: #666; font-size: 14px; line-height: 1.6;">
              If the button doesn't work, you can copy and paste this link into your browser:
            </p>
            <p style="color: #667eea; font-size: 14px; word-break: break-all;">
              ${verificationUrl}
            </p>
            
            <p style="color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">
              This verification link will expire in 24 hours. If you didn't create an account, please ignore this email.
            </p>
          </div>
        </div>
      `,
      text: `
Welcome to Finewood Furniture!

Hello ${userName},

Thank you for registering with Finewood Furniture. To complete your registration and activate your account, please verify your email address by clicking the link below:

${verificationUrl}

This verification link will expire in 24 hours. If you didn't create an account, please ignore this email.
      `
    };

    await transporter.sendMail(mailOptions);
    console.log("Email verification sent successfully to:", to);
  } catch (error) {
    console.error("Error sending email verification:", error);
    throw error;
  }
};

// Orders
const sendOrderConfirmation = async (to, order) => {
  try {
    const mailOptions = {
      from: '"Furniture Store" <usamarajput531@gmail.com>',
      to: to,
      subject: `Order Confirmation #${order._id}`,
      text: `
Thank you for your order!

Order ID: ${order._id}
Total Amount: $${order.totalAmount}
Status: ${order.status}

We will notify you once your order is shipped.
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

// Send shipped notification email
const sendShippedNotification = async (to, order) => {
  try {
    const productList = order.products && order.products.length > 0 
      ? order.products.map(item => `- ${item.productId?.name || 'Product'} (Quantity: ${item.quantity})`).join('\n')
      : 'Product details not available';

    const mailOptions = {
      from: '"Finewood Furniture" <usamarajput531@gmail.com>',
      to: to,
      subject: `Order Shipped - #${order._id.toString().slice(-6)}`,
      text: `
Your Order Has Been Shipped!

Order Details:
- Order ID: #${order._id.toString().slice(-6)}
- Customer: ${order.customerDetails.name}
- Shipping Address: ${order.customerDetails.address}, ${order.customerDetails.city}
- Total Amount: $${order.totalAmount}
- Payment Method: ${order.paymentMethod}

Shipping Information:
Your order is now on its way! You should receive it within 3-7 business days.
You will receive another email confirmation once your order is delivered.

Items in your order:
${productList}

Thank you for choosing Finewood Furniture!
If you have any questions, please contact our support team.
      `
    };

    await transporter.sendMail(mailOptions);
    console.log("Shipped email sent successfully");
  } catch (error) {
    console.error("Error sending shipped email:", error);
  }
};

// Send delivered notification email
const sendDeliveredNotification = async (to, order) => {
  try {
    const productList = order.products && order.products.length > 0 
      ? order.products.map(item => `- ${item.productId?.name || 'Product'} (Quantity: ${item.quantity})`).join('\n')
      : 'Product details not available';

    const mailOptions = {
      from: '"Finewood Furniture" <usamarajput531@gmail.com>',
      to: to,
      subject: `Order Delivered - #${order._id.toString().slice(-6)}`,
      text: `
Your Order Has Been Delivered!

Order Details:
- Order ID: #${order._id.toString().slice(-6)}
- Customer: ${order.customerDetails.name}
- Delivery Address: ${order.customerDetails.address}, ${order.customerDetails.city}
- Total Amount: $${order.totalAmount}
- Payment Method: ${order.paymentMethod}

Delivery Completed:
Congratulations! Your order has been successfully delivered.
We hope you love your new furniture from Finewood!

Delivered items:
${productList}

Please Rate Your Experience:
We would love to hear about your experience with our products and service!
Your feedback helps us improve and serve you better.

Thank you for choosing Finewood Furniture!
We appreciate your business and look forward to serving you again.
      `
    };

    await transporter.sendMail(mailOptions);
    console.log("Delivered email sent successfully");
  } catch (error) {
    console.error("Error sending delivered email:", error);
  }
};

// Contact
const sendContactEmail = async ({ name, email, phone, message }) => {
  const mailOptions = {
    from: `"Website Contact" <${process.env.SMTP_USER}>`,
    to: process.env.SMTP_USER,
    subject: "New Contact Message",
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
  };

  await transporter.sendMail(mailOptions);
};

// Password Reset Email
const sendPasswordResetEmail = async (to, resetUrl) => {
  try {
    const mailOptions = {
      from: '"Furniture Store" <usamarajput531@gmail.com>',
      to: to,
      subject: "Password Reset Request",
      text: `
Password Reset

You requested a password reset. Click the link below to set a new password:
${resetUrl}

This link will expire in 1 hour.
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Password reset email sent successfully");
  } catch (error) {
    console.error("Error sending password reset email:", error);
    throw error;
  }
};

module.exports = { 
  sendOrderConfirmation, 
  sendContactEmail, 
  sendPasswordResetEmail,
  sendShippedNotification,
  sendDeliveredNotification,
  sendEmailVerification  // NEW EXPORT
};