DATABASE_URL = "postgresql://postgres:9342@localhost:5432/hospital_ai"

SECRET_KEY = "hospital-ai-secret-key-change-this-later"

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 30


# ==========================
# EMAIL CONFIGURATION
# ==========================

MAIL_USERNAME = "YOUR_GMAIL@gmail.com"
MAIL_PASSWORD = "YOUR_GMAIL_APP_PASSWORD"

MAIL_FROM = MAIL_USERNAME

MAIL_PORT = 587
MAIL_SERVER = "smtp.gmail.com"

MAIL_STARTTLS = True
MAIL_SSL_TLS = False