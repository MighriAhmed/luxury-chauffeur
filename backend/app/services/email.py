import logging
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

import aiosmtplib

from app.config import get_settings

logger = logging.getLogger(__name__)


async def send_email(subject: str, html_body: str, reply_to: str | None = None) -> bool:
    settings = get_settings()

    if not settings.smtp_host or not settings.smtp_user:
        logger.warning("SMTP not configured — skipping email notification")
        return False

    message = MIMEMultipart("alternative")
    message["Subject"] = subject
    message["From"] = settings.smtp_from
    message["To"] = settings.notification_email
    if reply_to:
        message["Reply-To"] = reply_to

    message.attach(MIMEText(html_body, "html"))

    try:
        await aiosmtplib.send(
            message,
            hostname=settings.smtp_host,
            port=settings.smtp_port,
            username=settings.smtp_user,
            password=settings.smtp_password,
            start_tls=True,
        )
        return True
    except Exception:
        logger.exception("Failed to send email")
        return False


def booking_email_html(data: dict) -> str:
    service_labels = {
        "airport_transportation": "Airport Transportation",
        "experiential_tours": "Experiential Tours",
        "nationwide_transportation": "Nationwide Transportation",
        "special_events": "Special Events",
        "corporate_travel": "Corporate Travel",
        "chauffeur_service": "Chauffeur Service",
        "bus_rental": "Bus rental",
        "wheelchair_accessible": "Wheelchair Accessible Car in Tunisia",
        "group_bus_transfers": "Private & Group Bus Transfers in Tunisia",
    }
    transfer_labels = {
        "one_way": "One Way",
        "round_trip": "Return (Round Trip)",
    }
    service = service_labels.get(data.get("service_type", ""), data.get("service_type", ""))
    transfer = transfer_labels.get(data.get("transfer_type", "one_way"), data.get("transfer_type", "one_way"))
    return_rows = ""
    if data.get("transfer_type") == "round_trip":
        return_rows = f"""
      <tr><td colspan="2" style="padding:12px 8px 4px;font-weight:bold;border-top:1px solid #ddd;">Return journey</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Return pickup</td><td style="padding:8px;">{data.get('return_pickup_location', '—')}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Return drop-off</td><td style="padding:8px;">{data.get('return_dropoff_location', '—')}</td></tr>
"""

    return f"""
    <h2>New Chauffeur Booking Request</h2>
    <table style="border-collapse:collapse;width:100%;max-width:600px;">
      <tr><td style="padding:8px;font-weight:bold;">Name</td><td style="padding:8px;">{data['first_name']} {data['last_name']}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Email</td><td style="padding:8px;">{data['email']}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Phone</td><td style="padding:8px;">{data['phone']}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Service</td><td style="padding:8px;">{service}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Transfer Type</td><td style="padding:8px;">{transfer}</td></tr>
      <tr><td colspan="2" style="padding:12px 8px 4px;font-weight:bold;border-top:1px solid #ddd;">Outbound journey</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Pickup</td><td style="padding:8px;">{data['pickup_location']}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Drop-off</td><td style="padding:8px;">{data['dropoff_location']}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Date & Time</td><td style="padding:8px;">{data['pickup_date']} at {data['pickup_time']}</td></tr>
      {return_rows}
      <tr><td style="padding:8px;font-weight:bold;">Passengers</td><td style="padding:8px;">{data.get('passengers', 1)}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Notes</td><td style="padding:8px;">{data.get('notes') or '—'}</td></tr>
    </table>
    """


def contact_email_html(data: dict) -> str:
    return f"""
    <h2>New Contact Message</h2>
    <table style="border-collapse:collapse;width:100%;max-width:600px;">
      <tr><td style="padding:8px;font-weight:bold;">Name</td><td style="padding:8px;">{data['name']}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Email</td><td style="padding:8px;">{data['email']}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Subject</td><td style="padding:8px;">{data['subject']}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Message</td><td style="padding:8px;">{data['message']}</td></tr>
    </table>
    """
