from contextlib import asynccontextmanager
from io import BytesIO
import logging
import os
from pathlib import Path
import time
from typing import Any, Dict, Optional

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, UnidentifiedImageError
import torch
from torchvision import transforms
from transformers import ViTForImageClassification

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("pharmalens.api")

BASE_DIR = Path(__file__).resolve().parent
MODEL_NAME = "google/vit-base-patch16-224"
MODEL_PATH = Path(os.getenv("MODEL_PATH", str(BASE_DIR / "exp7_vit_best.pth")))

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/jpg", "image/png", "image/webp"}
ALLOWED_PIL_FORMATS = {"JPEG", "PNG", "WEBP"}

CLASS_NAMES = {0: "Good", 1: "Defective"}
MODEL_METRICS = {
    "architecture": "ViT-Base (patch16-224)",
    "accuracy": "91.53%",
    "macro_f1": 0.8819,
    "parameters": "85.8M",
    "test_samples": 118,
}

# Preprocessing wajib identik dengan tahap evaluasi Experiment 7
eval_transform = transforms.Compose(
    [
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(mean=(0.5, 0.5, 0.5), std=(0.5, 0.5, 0.5)),
    ]
)

state: Dict[str, Any] = {
    "device": torch.device("cuda" if torch.cuda.is_available() else "cpu"),
    "model": None,
    "model_loaded": False,
    "model_error": None,
}


def load_model() -> None:
    """Memuat arsitektur ViT-Base dan bobot lokal exp7_vit_best.pth."""
    device: torch.device = state["device"]

    if not MODEL_PATH.exists():
        msg = (
            f"File bobot model '{MODEL_PATH.name}' tidak ditemukan di '{MODEL_PATH}'. "
            "Silakan tempatkan file exp7_vit_best.pth di dalam folder backend/ "
            "lalu jalankan ulang server backend."
        )
        state["model"] = None
        state["model_loaded"] = False
        state["model_error"] = msg
        logger.warning(msg)
        return

    try:
        logger.info("Memuat arsitektur %s pada device: %s", MODEL_NAME, device)
        model = ViTForImageClassification.from_pretrained(
            MODEL_NAME,
            num_labels=2,
            ignore_mismatched_sizes=True,
        )

        logger.info("Memuat bobot lokal dari %s", MODEL_PATH)
        try:
            checkpoint = torch.load(MODEL_PATH, map_location=device, weights_only=True)
        except TypeError:
            checkpoint = torch.load(MODEL_PATH, map_location=device)

        if isinstance(checkpoint, dict) and "state_dict" in checkpoint:
            state_dict = checkpoint["state_dict"]
        elif isinstance(checkpoint, dict) and "model_state_dict" in checkpoint:
            state_dict = checkpoint["model_state_dict"]
        else:
            state_dict = checkpoint

        model.load_state_dict(state_dict)
        model.to(device)
        model.eval()

        state["model"] = model
        state["model_loaded"] = True
        state["model_error"] = None
        logger.info("Model PharmaLens berhasil dimuat dan siap digunakan.")
    except Exception as exc:  # pragma: no cover - defensive load error reporting
        msg = f"Gagal memuat bobot model '{MODEL_PATH.name}': {exc}"
        state["model"] = None
        state["model_loaded"] = False
        state["model_error"] = msg
        logger.exception(msg)


@asynccontextmanager
async def lifespan(_: FastAPI):
    load_model()
    yield


app = FastAPI(
    title="PharmaLens API",
    description=(
        "REST API Inspeksi Kualitas Fisik Obat Sediaan Tablet dan Kapsul "
        "berbasis Fine-Tuned Vision Transformer (google/vit-base-patch16-224)."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

# Aktifkan CORS agar mudah diakses dari localhost:5173 maupun domain produksi
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def build_health_payload() -> Dict[str, Any]:
    return {
        "status": "online",
        "service": "PharmaLens QC API",
        "device": state["device"].type,
        "model_name": MODEL_NAME,
        "model_loaded": bool(state["model_loaded"]),
        "weights_file": MODEL_PATH.name,
        "accuracy": MODEL_METRICS["accuracy"],
        "macro_f1": MODEL_METRICS["macro_f1"],
        "parameters": MODEL_METRICS["parameters"],
        "error": state["model_error"],
    }


def validate_and_open_image(file: UploadFile, content: bytes) -> Image.Image:
    filename = file.filename or "unknown"
    ext = Path(filename).suffix.lower()

    if ext and ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Format file '{ext}' tidak didukung. "
                "Harap unggah citra berformat JPG, JPEG, PNG, atau WEBP."
            ),
        )

    if file.content_type and file.content_type.lower() not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Tipe MIME '{file.content_type}' tidak valid. "
                "Harap unggah file gambar (JPG/JPEG/PNG/WEBP)."
            ),
        )

    if not content:
        raise HTTPException(
            status_code=400,
            detail="File yang diunggah kosong. Silakan pilih citra yang valid.",
        )

    try:
        img = Image.open(BytesIO(content))
        img_format = (img.format or "").upper()
        if img_format not in ALLOWED_PIL_FORMATS:
            raise HTTPException(
                status_code=400,
                detail=(
                    f"Isi file terdeteksi sebagai '{img_format or 'tidak dikenal'}'. "
                    "Gunakan gambar JPG, JPEG, PNG, atau WEBP."
                ),
            )
        img.load()
        return img.convert("RGB")
    except HTTPException:
        raise
    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="File yang diunggah bukan gambar yang valid atau file telah rusak.",
        )


@app.get("/")
def root() -> Dict[str, Any]:
    return build_health_payload()


@app.get("/health")
def health() -> Dict[str, Any]:
    return build_health_payload()


@app.post("/predict")
async def predict(file: UploadFile = File(...)) -> Dict[str, Any]:
    # Pastikan model tersedia; coba muat ulang jika file baru saja ditaruh
    if not state["model_loaded"] or state["model"] is None:
        if MODEL_PATH.exists():
            load_model()
        if not state["model_loaded"] or state["model"] is None:
            detail: Optional[str] = state["model_error"] or (
                f"File bobot model '{MODEL_PATH.name}' belum tersedia di folder backend/."
            )
            raise HTTPException(status_code=500, detail=detail)

    content = await file.read()
    image = validate_and_open_image(file, content)

    model: ViTForImageClassification = state["model"]
    device: torch.device = state["device"]

    input_tensor = eval_transform(image).unsqueeze(0).to(device)

    try:
        if device.type == "cuda":
            torch.cuda.synchronize()
        start_time = time.perf_counter()

        with torch.no_grad():
            outputs = model(pixel_values=input_tensor)
            probs = torch.softmax(outputs.logits, dim=-1)[0]

        if device.type == "cuda":
            torch.cuda.synchronize()
        inference_time_ms = round((time.perf_counter() - start_time) * 1000.0, 2)
    except Exception as exc:
        logger.exception("Error saat menjalankan inferensi: %s", exc)
        raise HTTPException(
            status_code=500,
            detail=f"Terjadi kesalahan saat menjalankan inferensi model: {exc}",
        )

    good_prob = float(probs[0].item())
    defective_prob = float(probs[1].item())

    class_index = 0 if good_prob >= defective_prob else 1
    label = CLASS_NAMES[class_index]

    good_pct = round(good_prob * 100.0, 2)
    defective_pct = round(defective_prob * 100.0, 2)
    confidence = good_pct if class_index == 0 else defective_pct

    if class_index == 0:
        qc_status = "LOLOS INSPEKSI"
        recommendation = (
            "Sediaan tablet/kapsul memenuhi standar visual Quality Control tanpa "
            "indikasi cacat fisik signifikan. Unit dapat dilanjutkan ke tahap "
            "pengemasan primer atau sampling batch sesuai SOP."
        )
    else:
        qc_status = "DITOLAK / PERLU CEK MANUAL"
        recommendation = (
            "Terdeteksi indikasi anomali atau cacat fisik (seperti retak, gumpil, "
            "noda warna, goresan, atau deformasi bentuk). Pisahkan unit ke jalur "
            "karantina (reject bin) dan lakukan inspeksi manual oleh analis QC."
        )

    return {
        "label": label,
        "class_index": class_index,
        "confidence": confidence,
        "probabilities": {
            "Good": good_pct,
            "Defective": defective_pct,
        },
        "qc_status": qc_status,
        "recommendation": recommendation,
        "inference_time_ms": inference_time_ms,
        "filename": file.filename or "image.png",
    }
