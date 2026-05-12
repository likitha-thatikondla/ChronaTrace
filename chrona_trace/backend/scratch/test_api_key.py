import requests
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("FEATHERLESS_API_KEY")
base_url = os.getenv("FEATHERLESS_BASE_URL", "https://api.featherless.ai/v1")
model = os.getenv("MODEL_NAME", "meta-llama/Meta-Llama-3-8B-Instruct")

print(f"Testing with API Key: {api_key[:10]}...")
print(f"URL: {base_url}/chat/completions")
print(f"Model: {model}")

headers = {
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json"
}

data = {
    "model": model,
    "messages": [{"role": "user", "content": "Hello, respond with 'success' if you receive this."}],
    "temperature": 0.2
}

try:
    response = requests.post(f"{base_url}/chat/completions", headers=headers, json=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
