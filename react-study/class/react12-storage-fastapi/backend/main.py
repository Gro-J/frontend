import re
from pathlib import Path
from uuid import uuid4

from fastapi import Depends, FastAPI, Form, HTTPException, UploadFile
from fastapi.responses import FileResponse
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from database import get_db
from models import StoredFile

UPLOAD_DIR = Path(__file__).parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)
MAX_SIZE = 5 * 1024 * 1024

app = FastAPI(title="React Storage API")


def clean_folder(folder: str) -> str:
    folder = folder.strip().strip("/")
    if len(folder) > 200 or (folder and not re.fullmatch(r"[\w-]+(/[\w-]+)*", folder)):
        raise HTTPException(400, "폴더명은 글자, 숫자, _, - 만 사용할 수 있습니다.")
    return folder


def detect_type(data: bytes) -> str | None:
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "image/png"
    if data.startswith(b"\xff\xd8\xff"):
        return "image/jpeg"
    if data.startswith((b"GIF87a", b"GIF89a")):
        return "image/gif"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "image/webp"
    return None


def to_item(row: StoredFile) -> dict:
    return {
        "id": row.id,
        "name": row.name,
        "fullPath": f"{row.folder}/{row.name}" if row.folder else row.name,
        "size": row.size,
        "url": f"/api/files/{row.id}/content",
    }


def find_file(file_id: int, db: Session) -> StoredFile:
    row = db.get(StoredFile, file_id)
    if row is None:
        raise HTTPException(404, "파일을 찾을 수 없습니다.")
    return row


@app.post("/api/files", status_code=201)
def upload_file(file: UploadFile, folder: str = Form(""), db: Session = Depends(get_db)):
    folder = clean_folder(folder)
    name = re.split(r"[\\/]", file.filename or "")[-1]
    if not name or len(name) > 255:
        raise HTTPException(400, "파일명을 확인하세요.")

    data = file.file.read(MAX_SIZE + 1)
    if len(data) > MAX_SIZE:
        raise HTTPException(413, "5MB 이하 파일만 올릴 수 있습니다.")
    content_type = detect_type(data)
    if content_type is None:
        raise HTTPException(415, "PNG, JPG, GIF, WEBP 이미지만 올릴 수 있습니다.")

    stored_name = uuid4().hex
    path = UPLOAD_DIR / stored_name
    path.write_bytes(data)

    row = StoredFile(folder=folder, name=name, stored_name=stored_name,
                     content_type=content_type, size=len(data))
    try:
        db.add(row)
        db.commit()
    except IntegrityError:
        path.unlink()
        raise HTTPException(409, "같은 폴더에 같은 이름의 파일이 있습니다.")
    except Exception:
        path.unlink()
        raise
    return to_item(row)


@app.get("/api/files")
def list_files(folder: str = "", db: Session = Depends(get_db)):
    folder = clean_folder(folder)
    rows = db.scalars(
        select(StoredFile).where(StoredFile.folder == folder).order_by(StoredFile.name)
    ).all()

    start = f"{folder}/" if folder else ""
    folders = db.scalars(select(StoredFile.folder).distinct()).all()
    prefixes = sorted({
        f[len(start):].split("/")[0]
        for f in folders
        if f.startswith(start) and f != folder
    })
    return {"folder": folder, "prefixes": prefixes, "items": [to_item(r) for r in rows]}


@app.get("/api/files/{file_id}/content")
def read_content(file_id: int, db: Session = Depends(get_db)):
    row = find_file(file_id, db)
    path = UPLOAD_DIR / row.stored_name
    if not path.exists():
        raise HTTPException(404, "저장된 파일이 없습니다.")
    return FileResponse(path, media_type=row.content_type,
                        headers={"X-Content-Type-Options": "nosniff"})


@app.delete("/api/files/{file_id}", status_code=204)
def delete_file(file_id: int, db: Session = Depends(get_db)):
    row = find_file(file_id, db)
    path = UPLOAD_DIR / row.stored_name
    db.delete(row)
    db.commit()
    path.unlink(missing_ok=True)
