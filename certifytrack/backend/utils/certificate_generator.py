from reportlab.lib.pagesizes import letter, A4
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.pdfgen import canvas
from reportlab.graphics.shapes import Drawing, Rect
from reportlab.graphics import renderPDF
import qrcode
from io import BytesIO
import os
from datetime import date
import uuid

def generate_qr_code(verification_url: str) -> BytesIO:
    """Generate QR code for certificate verification"""
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    qr.add_data(verification_url)
    qr.make(fit=True)
    
    qr_img = qr.make_image(fill_color="black", back_color="white")
    
    # Convert to BytesIO
    img_buffer = BytesIO()
    qr_img.save(img_buffer, format='PNG')
    img_buffer.seek(0)
    
    return img_buffer

def create_certificate(
    student_name: str,
    activity_title: str,
    issue_date: date,
    certificate_id: str,
    verification_url: str,
    output_path: str
) -> str:
    """Generate PDF certificate with QR code"""
    
    # Create document
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        rightMargin=72,
        leftMargin=72,
        topMargin=72,
        bottomMargin=18
    )
    
    # Container for the 'Flowable' objects
    story = []
    
    # Get styles
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=28,
        spaceAfter=30,
        alignment=TA_CENTER,
        textColor=colors.darkblue,
        fontName='Helvetica-Bold'
    )
    
    subtitle_style = ParagraphStyle(
        'CustomSubtitle',
        parent=styles['Heading2'],
        fontSize=20,
        spaceAfter=20,
        alignment=TA_CENTER,
        textColor=colors.black,
        fontName='Helvetica-Bold'
    )
    
    body_style = ParagraphStyle(
        'CustomBody',
        parent=styles['Normal'],
        fontSize=14,
        spaceAfter=12,
        alignment=TA_CENTER,
        fontName='Helvetica'
    )
    
    # Certificate header
    story.append(Spacer(1, 0.5*inch))
    story.append(Paragraph("CertifyTrack Institute", title_style))
    story.append(Paragraph("Certificate of Achievement", subtitle_style))
    story.append(Spacer(1, 0.5*inch))
    
    # Certificate content
    story.append(Paragraph("This is to certify that", body_style))
    story.append(Spacer(1, 0.2*inch))
    
    name_style = ParagraphStyle(
        'StudentName',
        parent=styles['Normal'],
        fontSize=24,
        spaceAfter=20,
        alignment=TA_CENTER,
        textColor=colors.darkblue,
        fontName='Helvetica-Bold'
    )
    story.append(Paragraph(student_name, name_style))
    
    story.append(Paragraph("has successfully completed", body_style))
    story.append(Spacer(1, 0.2*inch))
    
    activity_style = ParagraphStyle(
        'ActivityTitle',
        parent=styles['Normal'],
        fontSize=18,
        spaceAfter=20,
        alignment=TA_CENTER,
        textColor=colors.darkgreen,
        fontName='Helvetica-Bold'
    )
    story.append(Paragraph(activity_title, activity_style))
    
    story.append(Spacer(1, 0.3*inch))
    
    # Date and certificate ID
    info_style = ParagraphStyle(
        'InfoStyle',
        parent=styles['Normal'],
        fontSize=12,
        spaceAfter=8,
        alignment=TA_CENTER,
        fontName='Helvetica'
    )
    
    story.append(Paragraph(f"Date of Issue: {issue_date.strftime('%B %d, %Y')}", info_style))
    story.append(Paragraph(f"Certificate ID: {certificate_id}", info_style))
    
    story.append(Spacer(1, 0.3*inch))
    
    # Generate QR code
    qr_buffer = generate_qr_code(verification_url)
    
    # Save QR code temporarily
    qr_temp_path = os.path.join(os.path.dirname(output_path), f"temp_qr_{certificate_id}.png")
    with open(qr_temp_path, 'wb') as f:
        f.write(qr_buffer.read())
    
    # Add QR code to certificate
    try:
        qr_image = Image(qr_temp_path, width=1.5*inch, height=1.5*inch)
        story.append(qr_image)
        story.append(Spacer(1, 0.2*inch))
        story.append(Paragraph("Scan QR code to verify authenticity", info_style))
    except Exception as e:
        print(f"Error adding QR code: {e}")
    
    # Footer
    story.append(Spacer(1, 0.3*inch))
    footer_style = ParagraphStyle(
        'FooterStyle',
        parent=styles['Normal'],
        fontSize=10,
        alignment=TA_CENTER,
        textColor=colors.grey,
        fontName='Helvetica'
    )
    story.append(Paragraph("This certificate is digitally generated and verified.", footer_style))
    
    # Build PDF
    doc.build(story)
    
    # Clean up temporary QR code file
    try:
        os.remove(qr_temp_path)
    except:
        pass
    
    return output_path