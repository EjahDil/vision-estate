import pyotp
import qrcode
import io
import base64

def generate_2fa_secret():
    return pyotp.random_base32()

def get_qr_code_url(username: str, secret: str, issuer_name="GoogleAuthenticatorApp"):
    totp_uri = pyotp.totp.TOTP(secret).provisioning_uri(name=username, issuer_name=issuer_name)
    return totp_uri

def generate_qr_code_base64(qr_url: str) -> str:
    qr_img = qrcode.make(qr_url)
    buffered = io.BytesIO()
    qr_img.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode()
    return img_str
