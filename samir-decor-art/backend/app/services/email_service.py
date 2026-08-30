from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.image import MIMEImage
import smtplib
from app.core.config import settings
import os

def send_service_request_email(service_request, image_path: str = None) -> bool:
    if not settings.email_enabled:
        return True  # Email disabled, but not an error
    
    try:
        # Create message
        msg = MIMEMultipart()
        msg['From'] = settings.smtp_from_email
        msg['To'] = settings.business_email
        msg['Subject'] = f"New Service Request - ID: {service_request.id}"
        
        # Email body
        body = f"""
        New service request received:
        
        Name: {service_request.first_name} {service_request.last_name}
        Phone: {service_request.phone}
        City: {service_request.city}
        Area: {service_request.area} m²
        Address: {service_request.project_address}
        Location: {service_request.project_location}
        Description: {service_request.project_description}
        
        Created at: {service_request.created_at}
        """
        
        msg.attach(MIMEText(body, 'plain', 'utf-8'))
        
        # Add image if provided
        if image_path and os.path.exists(image_path):
            with open(image_path, 'rb') as img_file:
                img = MIMEImage(img_file.read())
                img.add_header('Content-Disposition', 'attachment', filename=os.path.basename(image_path))
                msg.attach(img)
        
        # Send email
        server = smtplib.SMTP(settings.smtp_host, settings.smtp_port)
        server.starttls()
        server.login(settings.smtp_username, settings.smtp_password)
        server.send_message(msg)
        server.quit()
        
        return True
        
    except Exception as e:
        print(f"Failed to send email: {e}")
        return False
