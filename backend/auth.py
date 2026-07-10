from flask import Blueprint, request, jsonify
from db import users_collection

import bcrypt

from datetime import datetime

from flask_jwt_extended import create_access_token

auth = Blueprint("auth", __name__)


@auth.route("/signup", methods=["POST"])
def signup():

    # Read JSON data
    data = request.get_json()

    # Extract fields
    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    # Validation
    if not name or not email or not password:
        return jsonify({
            "error": "All fields are required."
        }), 400

    # Check if email already exists
    existing_user = users_collection.find_one({
        "email": email
    })

    if existing_user:
        return jsonify({
            "error": "Email already registered."
        }), 409

    # Hash Password
    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    )

    # Create User Document
    new_user = {

        "name": name,

        "email": email,

        "password": hashed_password.decode("utf-8"),

        "role": "user",

        "isActive": True,

        "createdAt": datetime.utcnow()

    }

    # Insert User
    users_collection.insert_one(new_user)

    return jsonify({
        "message": "User Registered Successfully"
    }), 201
@auth.route("/login", methods=["POST"])
def login():

    # Read JSON
    data = request.get_json()

    # Extract Fields
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    # Validation
    if not email or not password:
        return jsonify({
            "error": "Email and Password are required."
        }), 400

    # Search User
    user = users_collection.find_one({
        "email": email
    })

    if not user:
        return jsonify({
            "error": "Invalid Email or Password."
        }), 401

    # Verify Password
    password_matches = bcrypt.checkpw(
        password.encode("utf-8"),
        user["password"].encode("utf-8")
    )

    if not password_matches:
        return jsonify({
            "error": "Invalid Email or Password."
        }), 401

    # Update Last Login
    users_collection.update_one(
        {
            "_id": user["_id"]
        },
        {
            "$set": {
                "lastLogin": datetime.utcnow()
            }
        }
    )

    # Generate JWT Token
    access_token = create_access_token(
        identity=str(user["_id"])
    )
#     print("NEW TOKEN:")
# print(access_token)

    return jsonify({

        "message": "Login Successful",

        "token": access_token,

        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user["role"]
        }

    }), 200