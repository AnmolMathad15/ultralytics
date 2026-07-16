# 🧠 NeuroVision AI
### *See Everything. Miss Nothing.*

![Python](https://img.shields.io/badge/Python-3.10%2B-blue?style=for-the-badge&logo=python)
![YOLOv8](https://img.shields.io/badge/YOLOv8-Ultralytics-orange?style=for-the-badge)
![COCO Dataset](https://img.shields.io/badge/Dataset-COCO%202017-green?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)

---

## 🚀 What is NeuroVision AI?

**NeuroVision AI** is a real-time object detection system powered by **YOLOv8**, trained on the **COCO 2017 dataset** to identify **80 everyday objects** with high speed and accuracy. From laptops and books to people and vehicles — NeuroVision sees it all.

> Originally built to detect only persons, NeuroVision AI has evolved into a full multi-class object detector capable of identifying common objects in any environment.

---
## 🎥 Demo Video

[Watch NeuroVision Demo](https://drive.google.com/file/d/1afWLqfVO5aibkXHt9l780UMReKPSDoYW/view?usp=sharing

https://github.com/user-attachments/assets/60c06fbf-8f64-4d36-b32e-2494ae2885d1







)
## 🎯 What Can It Detect?

NeuroVision AI detects **80 object classes** including:

| Category | Objects |
|----------|---------|
| 👤 People | Person |
| 🚗 Vehicles | Car, Bus, Truck, Motorcycle, Bicycle |
| 🖥️ Electronics | Laptop, Mouse, Keyboard, Cell Phone, TV, Remote |
| 📚 Everyday Items | Book, Bottle, Cup, Chair, Clock |
| 🐾 Animals | Cat, Dog, Bird, Horse, Elephant |
| 🍕 Food | Pizza, Apple, Banana, Sandwich, Donut |
| And many more... | Umbrella, Backpack, Scissors, Toothbrush, etc. |

---

## 🛠️ Tech Stack

- **Model:** YOLOv8n (Ultralytics)
- **Dataset:** COCO 2017 (118K training images, 5K validation images)
- **Framework:** Python + PyTorch
- **Training Platform:** Google Colab (T4 GPU)
- **Deployment:** Replit

---

## 📁 Project Structure

```
neurovision-ai/
│
├── best.pt                  # Trained YOLOv8 weights
├── detect.py                # Inference script (image/webcam)
├── requirements.txt         # Dependencies
└── README.md                # You are here
```

---

## ⚙️ Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/neurovision-ai.git
cd neurovision-ai

# Install dependencies
pip install ultralytics opencv-python
```

---

## 🔍 Usage

**Detect objects in an image:**
```python
from ultralytics import YOLO

model = YOLO('best.pt')
results = model('your_image.jpg')
results[0].show()
```

**Detect objects via webcam:**
```python
from ultralytics import YOLO

model = YOLO('best.pt')
results = model(source=0, show=True)  # 0 = webcam
```

**Run from command line:**
```bash
yolo detect predict model=best.pt source=your_image.jpg
```

---

## 🏋️ Training Details

| Parameter | Value |
|-----------|-------|
| Base Model | YOLOv8n (pretrained) |
| Dataset | COCO 2017 |
| Epochs | 50 |
| Image Size | 640x640 |
| Batch Size | 16 |
| Optimizer | Auto |
| Augmentation | Enabled |
| GPU | Tesla T4 |
| Training Time | ~3-5 hours |

---

## 📊 Model Performance

- Trained on **118,287** images
- Validated on **5,000** images
- Detects **80 object classes**
- Runs in **real-time** on standard hardware

---

## 🗺️ Roadmap

- [x] Single class detection (Person)
- [x] Multi-class detection (80 COCO classes)
- [ ] Custom object classes
- [ ] Web interface
- [ ] Mobile deployment
- [ ] Real-time video stream API

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🙏 Acknowledgements

- [Ultralytics YOLOv8](https://github.com/ultralytics/ultralytics)
- [COCO Dataset](https://cocodataset.org/)
- [Google Colab](https://colab.research.google.com/) for free GPU training

---

<p align="center">
  Built with ❤️ by <strong>NeuroVision AI Team</strong><br/>
  <em>See Everything. Miss Nothing.</em>
</p>
