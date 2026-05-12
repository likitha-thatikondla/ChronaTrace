import requests
import time

BASE_URL = "http://localhost:8000/api"

def debug_upload():
    with open("witness_a.txt", "w") as f:
        f.write("Witness report: I saw a suspicious individual at the North Gate at 10:00 AM on May 10th. He was carrying a black duffel bag.")
    
    files = {"file": ("witness_a.txt", open("witness_a.txt", "rb"), "text/plain")}
    data = {"case_id": "demo_test"}
    print("Uploading...")
    res = requests.post(f"{BASE_URL}/evidence/upload", files=files, data=data)
    print("Upload Res:", res.status_code, res.json())
    ev_id = res.json()["evidence_id"]
    
    for _ in range(5):
        time.sleep(2)
        status_res = requests.get(f"{BASE_URL}/evidence/list")
        ev = next((e for e in status_res.json() if e["evidence_id"] == ev_id), None)
        print("Status:", ev["ingestion_status"] if ev else "None")
        if ev and ev.get("file_metadata"):
            if "extraction_error" in ev["file_metadata"]:
                print("Error:", ev["file_metadata"]["extraction_error"])

if __name__ == "__main__":
    debug_upload()
