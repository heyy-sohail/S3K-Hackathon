# AI Text Detector

A premium, privacy-focused AI vs. Human text analysis tool. 

## 🚀 Features
- **Premium UI**: Modern glassmorphic design with dark mode.
- **Local Inference**: Uses a DistilBERT model to analyze text.
- **Privacy First**: No text is sent to external APIs (runs on your local machine).

## 🛠️ Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd AI-Text-Detector
```

### 2. Install Dependencies
Ensure you have Python 3.8+ installed.
```bash
pip install -r requirements.txt
```

### 3. Model Files
**Note**: The model files (`model.safetensors`) are too large for standard GitHub uploads (>250MB). 
To run this project, you need the following files in the root directory:
- `model.safetensors`
- `config.json`
- `tokenizer.json`
- `tokenizer_config.json`

If you are downloading this from GitHub and these files are missing, you can place your own DistilBERT-based classifier files here.

### 4. Run the Application
```bash
python app.py
```
Then visit `http://127.0.0.1:5000` in your browser.

## 📦 GitHub Upload Tip
If you want to keep the model on GitHub, use **Git LFS** (Large File Storage):
1. Install Git LFS: `git lfs install`
2. Track model files: `git lfs track "*.safetensors"`
3. Add/Commit as usual.
