import requests

def verify_full_flow():
    print("--- Verifying Full Registration & Login Flow ---")
    base_url = "http://localhost:8000/api/auth"
    reg_url = f"{base_url}/register/"
    login_url = f"{base_url}/login/"
    me_url = f"{base_url}/me/"
    
    headers = {"Origin": "http://localhost:3000"}
    test_user = {
        "email": "test_user_new@panelmind.ai",
        "name": "Test User",
        "password": "SecurePassword123!"
    }
    
    session = requests.Session()
    session.headers.update(headers)
    
    try:
        # 1. Register
        print(f"Registering user: {test_user['email']}...")
        reg_resp = session.post(reg_url, json=test_user)
        if reg_resp.status_code == 201:
            print("Registration Successful!")
        elif reg_resp.status_code == 400 and "already exists" in reg_resp.text:
            print("User already exists, proceeding to login...")
        else:
            print(f"Registration Failed: {reg_resp.status_code} - {reg_resp.text}")
            return

        # 2. Login
        print("\nLogging in...")
        login_data = {"email": test_user["email"], "password": test_user["password"]}
        login_resp = session.post(login_url, json=login_data)
        
        if login_resp.status_code == 200:
            print("Login Successful!")
            print(f"Cookies: {session.cookies.get_dict()}")
            
            # 3. Access 'Me' endpoint to verify session
            print("\nVerifying session via 'Me' endpoint...")
            me_resp = session.get(me_url)
            if me_resp.status_code == 200:
                print(f"Session Verified! User: {me_resp.json().get('name')}")
            else:
                print(f"Session Verification Failed: {me_resp.status_code} - {me_resp.text}")
        else:
            print(f"Login Failed: {login_resp.status_code} - {login_resp.text}")
            
    except Exception as e:
        print(f"Error during flow verification: {e}")

if __name__ == "__main__":
    verify_full_flow()
