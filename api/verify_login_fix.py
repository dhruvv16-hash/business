import requests

# Test User Credentials (matching seed data or default admin if exists)
# Note: Since the real app might not have 'admin' yet, we test the logic of cookie setting
def verify_login_logic():
    print("--- Verifying Login API CORS & Cookies ---")
    url = "http://localhost:8000/api/auth/login/"
    headers = {
        "Origin": "http://localhost:3000"
    }
    # We use hypothetical credentials to see if the server attempts to set cookies
    # even on failure, but primarily we want to check CORS headers and cookie format on success.
    try:
        # First, check CORS OPTIONS preflight
        preflight = requests.options(url, headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "Content-Type"
        })
        print(f"CORS Preflight Status: {preflight.status_code}")
        print(f"Access-Control-Allow-Origin: {preflight.headers.get('Access-Control-Allow-Origin')}")
        print(f"Access-Control-Allow-Credentials: {preflight.headers.get('Access-Control-Allow-Credentials')}")
        
        # Now try a login (this might fail if user doesn't exist, but we check headers)
        resp = requests.post(url, json={"email": "admin@panelmind.ai", "password": "password123"}, headers=headers)
        print(f"\nLogin Request Status: {resp.status_code}")
        if resp.cookies:
            print(f"Cookies Received: {resp.cookies.get_dict().keys()}")
            for name, value in resp.cookies.items():
                cookie_obj = next(c for c in resp.raw.getheaders() if 'set-cookie' in c[0].lower() and name in c[1])
                print(f"Cookie {name} Header: {cookie_obj[1]}")
        else:
            print("No cookies received (check credentials or backend logs if expected)")
            
    except Exception as e:
        print(f"Error during verification: {e}")

if __name__ == "__main__":
    verify_login_logic()
