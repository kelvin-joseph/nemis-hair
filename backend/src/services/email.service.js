const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Send booking confirmation email to the customer.
 */
async function sendBookingConfirmation(booking) {
  try {
    const date = new Date(booking.dateTime).toLocaleDateString("en-NG", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const time = new Date(booking.dateTime).toLocaleTimeString("en-NG", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Nemi's Hair <onboarding@resend.dev>",
      to: [booking.user.email],
      subject: `✂️ Booking Confirmed — ${booking.service.name} on ${date}`,
      html: buildConfirmationEmail({ booking, date, time }),
    });

    if (error) {
      console.error("Resend error:", error);
      return;
    }

    console.log("✅ Confirmation email sent:", data.id);
  } catch (err) {
    console.error("Email service error:", err.message);
  }
}

/**
 * Send payment receipt email.
 */
async function sendPaymentReceipt({ email, name, amount, txRef }) {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Nemi's Hair <onboarding@resend.dev>",
      to: [email],
      subject: `🧾 Payment Receipt — ₦${amount.toLocaleString()}`,
      html: buildReceiptEmail({ name, amount, txRef }),
    });

    if (error) {
      console.error("Resend receipt error:", error);
      return;
    }

    console.log("✅ Receipt email sent:", data.id);
  } catch (err) {
    console.error("Receipt email error:", err.message);
  }
}

/**
 * Build the booking confirmation HTML email.
 */
function buildConfirmationEmail({ booking, date, time }) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Booking Confirmed</title>
    </head>
    <body style="margin:0;padding:0;background:#F5F0E8;font-family:Georgia,serif;">

      <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F0E8;padding:40px 0;">
        <tr>
          <td align="center">
            <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">

              <!-- Header -->
              <tr>
                <td style="background:#0A0A0A;padding:32px;text-align:center;">
                  <h1 style="margin:0;font-family:Georgia,serif;font-size:26px;letter-spacing:0.15em;color:#C9A84C;">
                    NEMI'S HAIR
                  </h1>
                  <p style="margin:6px 0 0;font-size:11px;letter-spacing:0.2em;color:#666;text-transform:uppercase;">
                    Luxury Hair Studio · Lagos
                  </p>
                </td>
              </tr>

              <!-- Gold divider -->
              <tr>
                <td style="height:3px;background:linear-gradient(90deg,#C9A84C,#E8C97A,#C9A84C);"></td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="background:#ffffff;padding:48px 40px;">
                  <h2 style="margin:0 0 8px;font-size:28px;color:#0A0A0A;">
                    Booking Confirmed! ✓
                  </h2>
                  <p style="margin:0 0 32px;font-size:15px;color:#666;line-height:1.6;">
                    Hi <strong>${booking.user.name}</strong>, your appointment is all set.
                    We look forward to seeing you!
                  </p>

                  <!-- Booking details table -->
                  <table width="100%" cellpadding="0" cellspacing="0"
                    style="border:1px solid #E8E0D4;border-collapse:collapse;margin-bottom:32px;">
                    <tr style="background:#FAFAF8;">
                      <td style="padding:14px 18px;border-bottom:1px solid #E8E0D4;color:#888;font-size:13px;width:40%;">
                        Service
                      </td>
                      <td style="padding:14px 18px;border-bottom:1px solid #E8E0D4;color:#0A0A0A;font-size:14px;font-weight:bold;">
                        ${booking.service.name}
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:14px 18px;border-bottom:1px solid #E8E0D4;color:#888;font-size:13px;">
                        Stylist
                      </td>
                      <td style="padding:14px 18px;border-bottom:1px solid #E8E0D4;color:#0A0A0A;font-size:14px;">
                        ${booking.stylist.name}
                      </td>
                    </tr>
                    <tr style="background:#FAFAF8;">
                      <td style="padding:14px 18px;border-bottom:1px solid #E8E0D4;color:#888;font-size:13px;">
                        Date
                      </td>
                      <td style="padding:14px 18px;border-bottom:1px solid #E8E0D4;color:#0A0A0A;font-size:14px;">
                        ${date}
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:14px 18px;border-bottom:1px solid #E8E0D4;color:#888;font-size:13px;">
                        Time
                      </td>
                      <td style="padding:14px 18px;border-bottom:1px solid #E8E0D4;color:#0A0A0A;font-size:14px;">
                        ${time}
                      </td>
                    </tr>
                    <tr style="background:#FAFAF8;">
                      <td style="padding:14px 18px;color:#888;font-size:13px;">
                        Duration
                      </td>
                      <td style="padding:14px 18px;color:#0A0A0A;font-size:14px;">
                        ${booking.service.duration} minutes
                      </td>
                    </tr>
                  </table>

                  <!-- Price box -->
                  <table width="100%" cellpadding="0" cellspacing="0"
                    style="background:#0A0A0A;margin-bottom:32px;">
                    <tr>
                      <td style="padding:18px 20px;color:#888;font-size:13px;">Total Amount</td>
                      <td style="padding:18px 20px;text-align:right;color:#C9A84C;font-size:24px;font-family:Georgia,serif;">
                        ₦${booking.service.price.toLocaleString()}
                      </td>
                    </tr>
                  </table>

                  <!-- Location box -->
                  <table width="100%" cellpadding="0" cellspacing="0"
                    style="background:#FAFAF8;border:1px solid #E8E0D4;margin-bottom:32px;">
                    <tr>
                      <td style="padding:20px 24px;">
                        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#C9A84C;">
                          Studio Location
                        </p>
                        <p style="margin:0 0 4px;font-size:14px;color:#0A0A0A;">
                          📍 23 Adeola Odeku Street, Victoria Island, Lagos
                        </p>
                        <p style="margin:0 0 4px;font-size:14px;color:#555;">
                          📞 +234 801 234 5678
                        </p>
                        <p style="margin:0;font-size:14px;color:#555;">
                          🕐 Please arrive 5 minutes before your appointment
                        </p>
                      </td>
                    </tr>
                  </table>

                  <!-- Notes if any -->
                  ${
                    booking.notes
                      ? `
                  <table width="100%" cellpadding="0" cellspacing="0"
                    style="background:#FAFAF8;border-left:3px solid #C9A84C;margin-bottom:32px;">
                    <tr>
                      <td style="padding:16px 20px;">
                        <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#C9A84C;">
                          Your Notes
                        </p>
                        <p style="margin:0;font-size:14px;color:#555;font-style:italic;">
                          "${booking.notes}"
                        </p>
                      </td>
                    </tr>
                  </table>
                  `
                      : ""
                  }

                  <!-- CTA button -->
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td align="center">
                        <a href="https://nemishair.com/account"
                          style="display:inline-block;background:#C9A84C;color:#0A0A0A;text-decoration:none;padding:14px 36px;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;font-family:Arial,sans-serif;font-weight:bold;">
                          View My Booking
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Gold divider -->
              <tr>
                <td style="height:3px;background:linear-gradient(90deg,#C9A84C,#E8C97A,#C9A84C);"></td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background:#0A0A0A;padding:28px 40px;text-align:center;">
                  <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#C9A84C;">
                    Need to cancel or reschedule?
                  </p>
                  <p style="margin:0 0 16px;font-size:13px;color:#666;">
                    Call us at +234 801 234 5678 or reply to this email at least 24 hours in advance.
                  </p>
                  <p style="margin:0;font-size:11px;color:#444;">
                    © ${new Date().getFullYear()} Nemi's Hair · Victoria Island, Lagos ·
                    <a href="https://nemishair.com" style="color:#C9A84C;text-decoration:none;">nemishair.com</a>
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>

    </body>
    </html>
  `;
}

/**
 * Build the payment receipt HTML email.
 */
function buildReceiptEmail({ name, amount, txRef }) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <body style="margin:0;padding:0;background:#F5F0E8;font-family:Georgia,serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F0E8;padding:40px 0;">
        <tr>
          <td align="center">
            <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
              <tr>
                <td style="background:#0A0A0A;padding:32px;text-align:center;">
                  <h1 style="margin:0;font-size:24px;letter-spacing:0.15em;color:#C9A84C;">NEMI'S HAIR</h1>
                </td>
              </tr>
              <tr>
                <td style="height:3px;background:linear-gradient(90deg,#C9A84C,#E8C97A,#C9A84C);"></td>
              </tr>
              <tr>
                <td style="background:#ffffff;padding:48px 40px;">
                  <h2 style="margin:0 0 8px;font-size:26px;color:#0A0A0A;">Payment Received 🧾</h2>
                  <p style="margin:0 0 32px;font-size:15px;color:#666;">
                    Hi <strong>${name}</strong>, we received your payment successfully.
                  </p>
                  <table width="100%" style="border:1px solid #E8E0D4;border-collapse:collapse;margin-bottom:28px;">
                    <tr style="background:#FAFAF8;">
                      <td style="padding:14px 18px;color:#888;font-size:13px;border-bottom:1px solid #E8E0D4;">Amount Paid</td>
                      <td style="padding:14px 18px;color:#C9A84C;font-size:22px;border-bottom:1px solid #E8E0D4;">₦${amount.toLocaleString()}</td>
                    </tr>
                    <tr>
                      <td style="padding:14px 18px;color:#888;font-size:13px;">Reference</td>
                      <td style="padding:14px 18px;color:#0A0A0A;font-size:13px;font-family:monospace;">${txRef}</td>
                    </tr>
                  </table>
                  <p style="margin:0;font-size:13px;color:#888;">
                    Keep this reference number for your records.
                  </p>
                </td>
              </tr>
              <tr>
                <td style="height:3px;background:linear-gradient(90deg,#C9A84C,#E8C97A,#C9A84C);"></td>
              </tr>
              <tr>
                <td style="background:#0A0A0A;padding:24px;text-align:center;">
                  <p style="margin:0;font-size:11px;color:#444;">
                    © ${new Date().getFullYear()} Nemi's Hair ·
                    <a href="https://nemishair.com" style="color:#C9A84C;text-decoration:none;">nemishair.com</a>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

module.exports = { sendBookingConfirmation, sendPaymentReceipt };
