import fitz

def create_pdf(filename):
    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((50, 50), "AUTOPSY REPORT")
    page.insert_text((50, 100), "Case ID: 2024-X12")
    page.insert_text((50, 150), "Subject: Jane Doe")
    page.insert_text((50, 200), "Findings: Multiple blunt force trauma. Time of death estimated between 10 PM and 11 PM.")
    doc.save(filename)
    doc.close()
    print(f"PDF created: {filename}")

if __name__ == "__main__":
    create_pdf("c:\\Users\\likit\\OneDrive\\Desktop\\chronatrace_proj\\chrona_trace\\backend\\data\\test_samples\\autopsy_report.pdf")
