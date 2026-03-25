from fastapi import FastAPI, UploadFile, File
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pdf2image import convert_from_bytes
from PIL import Image
import tempfile
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 개발 중엔 * 허용, 배포 시에는 특정 도메인만
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/pdf-to-long-image")
async def pdf_to_long_image(file: UploadFile = File(...)):
    content = await file.read()
    images = convert_from_bytes(content, dpi=200)

    widths, heights = zip(*(i.size for i in images))
    total_height = sum(heights)
    max_width = max(widths)

    long_image = Image.new('RGB', (max_width, total_height), color=(255, 255, 255))

    y_offset = 0
    for img in images:
        long_image.paste(img, (0, y_offset))
        y_offset += img.size[1]

    with tempfile.NamedTemporaryFile(delete=False, suffix=".png") as tmp:
        long_image.save(tmp.name, format="PNG")
        return FileResponse(tmp.name, media_type="image/png", filename="full_scroll_image.png")
