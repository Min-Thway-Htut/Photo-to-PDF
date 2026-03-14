from flask import Flask, request, send_file, jsonify
from flask_cors import CORS
from PIL import Image
import io

app = Flask(__name__)
CORS(app)  # Allow requests from frontend

@app.route('/convert', methods=['POST'])
def convert_to_pdf():
    files = request.files.getlist('images')
    if not files:
        return jsonify({"error": "No images uploaded"}), 400

    images = []
    for f in files:
        try:
            img = Image.open(f).convert('RGB')
            images.append(img)
        except Exception as e:
            print(f"Skipping {f.filename}: {e}")

    if not images:
        return jsonify({"error": "No valid images"}), 400

    pdf_bytes = io.BytesIO()
    images[0].save(pdf_bytes, format='PDF', save_all=True, append_images=images[1:])
    pdf_bytes.seek(0)

    return send_file(
        pdf_bytes,
        as_attachment=True,
        download_name="output.pdf",
        mimetype='application/pdf'
    )

if __name__ == '__main__':
    app.run(debug=True)