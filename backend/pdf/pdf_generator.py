from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.units import inch


def generate_prescription_pdf(prescription, filename):
    doc = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()
    elements = []

    elements.append(
        Paragraph("<b>AI Hospital Management System</b>", styles["Title"])
    )

    elements.append(
        Paragraph("<b>Prescription</b>", styles["Heading2"])
    )

    elements.append(
        Paragraph(f"<b>Patient ID:</b> {prescription.patient_id}", styles["Normal"])
    )

    elements.append(
        Paragraph(f"<b>Doctor ID:</b> {prescription.doctor_id}", styles["Normal"])
    )

    elements.append(
        Paragraph(f"<b>Diagnosis:</b> {prescription.diagnosis}", styles["Normal"])
    )

    elements.append(
        Paragraph(f"<b>Medicines:</b> {prescription.medicines}", styles["Normal"])
    )

    elements.append(
        Paragraph(f"<b>Dosage:</b> {prescription.dosage}", styles["Normal"])
    )

    elements.append(
        Paragraph(f"<b>Notes:</b> {prescription.notes}", styles["Normal"])
    )

    elements.append(
        Paragraph(
            f"<b>Date:</b> {prescription.prescribed_date}",
            styles["Normal"]
        )
    )

    elements.append(Paragraph("<br/><br/>", styles["Normal"]))

    elements.append(
        Paragraph(
            "<b>Doctor Signature:</b> ____________________",
            styles["Normal"]
        )
    )

    doc.build(elements)

    return filename