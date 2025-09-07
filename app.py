# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import mysql.connector
# from mysql.connector import Error
# from werkzeug.security import generate_password_hash

# app = Flask(__name__)
# CORS(app)

# # ----------------- MySQL Database Config -----------------
# db_config = {
#     "host": "localhost",
#     "user": "root",          # change to your MySQL username
#     "password": "root", # change to your MySQL password
#     "database": "formdb"     # make sure this DB exists
# }

# # ----------------- Create Table (run once in MySQL) -----------------
# """
# CREATE DATABASE formdb;
# USE formdb;

# CREATE TABLE users (
#     id INT AUTO_INCREMENT PRIMARY KEY,
#     name VARCHAR(100),
#     email VARCHAR(150) UNIQUE,
#     phone VARCHAR(15),
#     gender VARCHAR(10),
#     role VARCHAR(20),
#     dob DATE,
#     terms BOOLEAN,
#     profileName VARCHAR(255),
#     password_hash VARCHAR(255)
# );
# """

# # ----------------- POST endpoint -----------------
# @app.route("/api/submit-form", methods=["POST"])
# def submit_form():
#     data = request.json
#     print("Received form data:", data)

#     try:
#         conn = mysql.connector.connect(**db_config)
#         cursor = conn.cursor()

#         # Hash password before saving
#         hashed_password = generate_password_hash(data["password"])

#         insert_query = """
#             INSERT INTO users 
#             (name, email, phone, gender, role, dob, terms, profileName, password_hash)
#             VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
#         """

#         values = (
#             data.get("name"),
#             data.get("email"),
#             data.get("phone"),
#             data.get("gender"),
#             data.get("role"),
#             data.get("dob")[:10] if data.get("dob") else None,  # extract YYYY-MM-DD
#             data.get("terms"),
#             data.get("profileName"),
#             hashed_password,
#         )

#         cursor.execute(insert_query, values)
#         conn.commit()

#         return jsonify({"message": "Form data stored successfully"}), 201

#     except Error as e:
#         print("Database error:", e)
#         return jsonify({"error": str(e)}), 500

#     finally:
#         if cursor:
#             cursor.close()
#         if conn:
#             conn.close()


# if __name__ == "__main__":
#     app.run(debug=True)




from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
from werkzeug.security import generate_password_hash

app = Flask(__name__)
CORS(app)

# ----------------- MySQL Database Config -----------------
db_config = {
    "host": "localhost",
    "user": "root",      # change to your MySQL username
    "password": "root",  # change to your MySQL password
    "database": "formdb" # make sure this DB exists
}

# ----------------- Utility function -----------------
def get_db_connection():
    return mysql.connector.connect(**db_config)

# ----------------- POST endpoint -----------------
@app.route("/api/submit-form", methods=["POST"])
def submit_form():
    data = request.json
    print("Received form data:", data)

    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor()

        # Hash password before saving
        hashed_password = generate_password_hash(data["password"])

        insert_query = """
            INSERT INTO users 
            (name, email, phone, gender, role, dob, terms, profileName, password_hash)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """

        values = (
            data.get("name"),
            data.get("email"),
            data.get("phone"),
            data.get("gender"),
            data.get("role"),
            data.get("dob")[:10] if data.get("dob") else None,  # extract YYYY-MM-DD
            data.get("terms"),
            data.get("profileName"),
            hashed_password,
        )

        cursor.execute(insert_query, values)
        conn.commit()

        return jsonify({"message": "Form data stored successfully"}), 201

    except Error as e:
        print("Database error:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
# ----------------- READ (with Search, Pagination, Sorting) -----------------
# ----------------- GET all users -----------------
@app.route("/api/users", methods=["GET"])
def get_users():
    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
           SELECT id, name, email, phone, gender, role, dob, terms, profileName
            FROM users
            ORDER BY name DESC
        """)
        users = cursor.fetchall()

        return jsonify(users), 200

    except Error as e:
        print("Database error:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

# ----------------- READ (Single User) -----------------
@app.route("/api/users/<int:user_id>", methods=["GET"])
def get_user(user_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM users WHERE id=%s", (user_id,))
        user = cursor.fetchone()
        if not user:
            return jsonify({"error": "User not found"}), 404
        return jsonify(user), 200
    except Error as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# ----------------- UPDATE -----------------
# ----------------- UPDATE user -----------------
@app.route("/api/users/<int:user_id>", methods=["PUT"])
def update_user(user_id):
    data = request.json
    print("Updating user:", user_id, data)

    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor()

        update_query = """
            UPDATE users
            SET name=%s, email=%s, phone=%s, gender=%s, role=%s, dob=%s, terms=%s, profileName=%s
            WHERE id=%s
        """

        values = (
            data.get("name"),
            data.get("email"),
            data.get("phone"),
            data.get("gender"),
            data.get("role"),
            data.get("dob")[:10] if data.get("dob") else None,
            data.get("terms"),
            data.get("profileName"),
            user_id,
        )

        cursor.execute(update_query, values)
        conn.commit()

        if cursor.rowcount == 0:
            return jsonify({"error": "User not found"}), 404

        return jsonify({"message": "User updated successfully"}), 200

    except Error as e:
        print("Database error:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


# ----------------- DELETE user -----------------
@app.route("/api/users/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor()

        cursor.execute("DELETE FROM users WHERE id=%s", (user_id,))
        conn.commit()

        if cursor.rowcount == 0:
            return jsonify({"error": "User not found"}), 404

        return jsonify({"message": "User deleted successfully"}), 200

    except Error as e:
        print("Database error:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


if __name__ == "__main__":
    app.run(debug=True)
