import smtplib
import ssl
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.image import MIMEImage
from email.header import Header
from email.utils import formatdate
from typing import Optional
import os
import logging
from app.core.config import settings

logger = logging.getLogger(__name__)

def send_service_request_email(service_request, image_path: Optional[str] = None) -> bool:
    """
    Send email notification for a service request with proper security and UTF-8 support.
    
    Args:
        service_request: The ServiceRequest object
        image_path: Path to the uploaded image (optional)
        
    Returns:
        bool: True if email was sent successfully, False otherwise
    """
    try:
        # Check if email sending is enabled
        if not settings.email_enabled:
            logger.info("Email sending disabled by configuration")
            return False
            
        # Validate SMTP configuration
        if not all([settings.smtp_host, settings.smtp_port, 
                   settings.smtp_username, settings.smtp_password,
                   settings.smtp_from_email, settings.smtp_to_email]):
            logger.warning("Incomplete SMTP configuration, skipping email sending")
            return False
        
        # Create message
        msg = MIMEMultipart('alternative')
        msg['From'] = settings.smtp_from_email
        msg['To'] = settings.smtp_to_email
        msg['Subject'] = Header(f"New Microcement Service Request — #{service_request.id} — Samir Decor Art", 'utf-8')
        msg['Date'] = formatdate(localtime=True)
        
        # Create plain text version (no HTML escaping needed for plain text)
        plain_text_body = f"""New Service Request Details:

Customer Name: {service_request.first_name} {service_request.last_name}
Phone: {service_request.phone}
City: {service_request.city}
Area: {service_request.area}
Project Address: {service_request.project_address}
Project Location: {service_request.project_location}
Description: {service_request.project_description}

Request ID: {service_request.id}
Submitted at: {service_request.created_at}
"""
        
        # Create HTML version with proper escaping
        html_body = f"""<html>
  <body>
    <h2>New Service Request Details</h2>
    <p><strong>Customer Name:</strong> {service_request.first_name} {service_request.last_name}</p>
    <p><strong>Phone:</strong> {service_request.phone}</p>
    <p><strong>City:</strong> {service_request.city}</p>
    <p><strong>Area:</strong> {service_request.area}</p>
    <p><strong>Project Address:</strong> {service_request.project_address}</p>
    <p><strong>Project Location:</strong> {service_request.project_location}</p>
    <p><strong>Description:</strong> {service_request.project_description}</p>
    <p><strong>Request ID:</strong> {service_request.id}</p>
    <p><strong>Submitted at:</strong> {service_request.created_at}</p>
  </body>
</html>"""
        
        # Add plain text and HTML parts
        msg.attach(MIMEText(plain_text_body, 'plain', 'utf-8'))
        msg.attach(MIMEText(html_body, 'html', 'utf-8'))
        
        # Add image attachment if present
        if image_path:
            try:
                # Validate the image path is within the allowed directory
                full_image_path = os.path.join(settings.base_path, image_path)
                
                # Security check: ensure path is within uploads directory
                upload_dir = os.path.join(settings.base_path, "uploads", "service-requests")
                if not full_image_path.startswith(upload_dir):
                    logger.warning(f"Attempted to attach file outside allowed directory: {full_image_path}")
                    return False
                
                # Check if file exists and is a regular file
                if not os.path.exists(full_image_path) or not os.path.isfile(full_image_path):
                    logger.warning(f"Image file does not exist or is not a regular file: {full_image_path}")
                    return False
                
                # Get file extension for attachment name
                _, ext = os.path.splitext(full_image_path)
                if ext:
                    attachment_name = f"samir-decor-art-project-{service_request.id}{ext}"
                else:
                    attachment_name = f"samir-decor-art-project-{service_request.id}"
                
                with open(full_image_path, 'rb') as img_file:
                    img_data = img_file.read()
                    img_mime = MIMEImage(img_data)
                    img_mime.add_header('Content-Disposition', 'attachment', filename=attachment_name)
                    msg.attach(img_mime)
                    
            except Exception as e:
                logger.error(f"Failed to attach image: {e}")
                # Continue without image attachment rather than fail the entire email
        
        # Send email
        if settings.smtp_use_ssl:
            context = ssl.create_default_context()
            with smtplib.SMTP_SSL(settings.smtp_host, settings.smtp_port, 
                                 timeout=settings.smtp_timeout, context=context) as server:
                server.login(settings.smtp_username, settings.smtp_password)
                server.send_message(msg)
        elif settings.smtp_use_starttls:
            with smtplib.SMTP(settings.smtp_host, settings.smtp_port, 
                            timeout=settings.smtp_timeout) as server:
                server.starttls()
                server.login(settings.smtp_username, settings.smtp_password)
                server.send_message(msg)
        else:
            # Fallback to plain SMTP
            with smtplib.SMTP(settings.smtp_host, settings.smtp_port, 
                            timeout=settings.smtp_timeout) as server:
                server.login(settings.smtp_username, settings.smtp_password)
                server.send_message(msg)
                
        logger.info(f"Email sent successfully for service request #{service_request.id}")
        return True
        
    except Exception as e:
        logger.error(f"Failed to send email for service request #{service_request.id}: {e}")
        return False
