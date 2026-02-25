import requests
import json

BASE_URL = "http://localhost:8000/api"
AUTH_URL = f"{BASE_URL}/token/"
SEED_URL = f"{BASE_URL}/system/seed_data/"

def seed():
    try:
        # Get Token
        print("Obtaining token...")
        auth_resp = requests.post(AUTH_URL, json={"username": "admin", "password": "admin123"})
        auth_resp.raise_for_status()
        token = auth_resp.json()["access"]
        
        # Seed Data
        print("Seeding data...")
        headers = {"Authorization": f"Bearer {token}"}
        seed_resp = requests.post(SEED_URL, headers=headers)
        print(seed_resp.json())
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    seed()
