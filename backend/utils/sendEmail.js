// backend/utils/sendEmail.js
import nodemailer from "nodemailer";

const sendOrderEmail = async (order, user) => {
    const transporter = nodemailer.createTransport({
        service: "gmail", // or configure Mailtrap/SendGrid
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const itemsHtml = order.items
        .map(
            (item) =>
                `<p>${item.name} (${item.size}) x ${item.qty} - ₹${item.price * item.qty}</p>`
        )
        .join("");

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: `Order Confirmation - #${order._id}`,
        html: `
      <h1>Thank you for your order!</h1>
      <p>Order ID: ${order._id}</p>
      <p>Order Date: ${new Date(order.orderDate).toLocaleString()}</p>
      <h3>Items:</h3>
      ${itemsHtml}
      <h2>Total: ₹${order.totalPrice}</h2>
      <p>We appreciate your purchase.</p>
    `,
    };

    await transporter.sendMail(mailOptions);
};

export default sendOrderEmail;
