from flask import Flask, jsonify, send_from_directory
import os

app = Flask(__name__, static_folder="static")

@app.get("/")
def index():
    return send_from_directory("static", "index.html")

@app.get("/health")
def health():
    return jsonify(
        status="online",
        service="Axiom Cloud Phone",
        android_target="Android 10",
        vm_connected=False
    )

@app.get("/vm-status")
def vm_status():
    return jsonify(
        connected=False,
        message="Android VM gateway is not configured yet."
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8080)))
