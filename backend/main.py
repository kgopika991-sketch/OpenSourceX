from fastapi import FastAPI
from pydantic import BaseModel
from database import get_db_connection


app = FastAPI(
    title="OpenSourceX API",
    description="Open-source issue recommendation API",
    version="1.0.0"
)


# =========================
# HOME
# =========================

@app.get("/")
def home():
    return {
        "message": "OpenSourceX Backend is running!",
        "status": "success"
    }


# =========================
# HEALTH CHECK
# =========================

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy"
    }


# =========================
# DATABASE TEST
# =========================

@app.get("/api/db-test")
def database_test():
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT DATABASE()")
        database_name = cursor.fetchone()[0]

        return {
            "status": "success",
            "database": database_name,
            "message": "MySQL connected successfully!"
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# =========================
# REGISTER
# =========================

class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    github_username: str | None = None


@app.post("/api/register")
def register_user(user: RegisterRequest):
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        # Check whether email already exists
        cursor.execute(
            "SELECT user_id FROM users WHERE email = %s",
            (user.email,)
        )

        existing_user = cursor.fetchone()

        if existing_user:
            return {
                "status": "error",
                "message": "Email already registered"
            }

        # Insert new user
        cursor.execute(
            """
            INSERT INTO users
            (name, email, password, github_username)
            VALUES (%s, %s, %s, %s)
            """,
            (
                user.name,
                user.email,
                user.password,
                user.github_username
            )
        )

        connection.commit()

        return {
            "status": "success",
            "message": "User registered successfully!",
            "user_id": cursor.lastrowid
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# =========================
# LOGIN
# =========================

class LoginRequest(BaseModel):
    email: str
    password: str


@app.post("/api/login")
def login_user(user: LoginRequest):
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT user_id, name, email, github_username
            FROM users
            WHERE email = %s AND password = %s
            """,
            (user.email, user.password)
        )

        existing_user = cursor.fetchone()

        if not existing_user:
            return {
                "status": "error",
                "message": "Invalid email or password"
            }

        return {
            "status": "success",
            "message": "Login successful!",
            "user": existing_user
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()