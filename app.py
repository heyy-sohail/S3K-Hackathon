from flask import Flask, request, jsonify, send_from_directory
from transformers import AutoModelForSequenceClassification, AutoTokenizer
import torch
import os

app = Flask(__name__, static_folder='s3k')

# Load model and tokenizer from the root directory
print("Loading model...")
model_path = "."
tokenizer = AutoTokenizer.from_pretrained(model_path)
model = AutoModelForSequenceClassification.from_pretrained(model_path)
model.eval()

@app.route('/')
def index():
    return send_from_directory('s3k', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('s3k', path)

@app.route('/api/analyze', methods=['POST'])
def analyze():
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({'error': 'No text provided'}), 400
    
    # Tokenize and predict
    inputs = tokenizer(text, return_tensors="pt", truncation=True, max_length=512)
    with torch.no_grad():
        outputs = model(**inputs)
        logits = outputs.logits
        probabilities = torch.softmax(logits, dim=1)
        
    # Assuming LABEL_0 is Human and LABEL_1 is AI
    # We can check the config to be sure, but standard is often index 1 = AI
    # Let's get the max score and class
    result = probabilities[0].tolist()
    
    # Return probabilities for all classes
    return jsonify({
        'probabilities': result,
        'label': torch.argmax(logits).item()
    })

if __name__ == '__main__':
    app.run(port=5000, debug=True)
