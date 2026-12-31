# react12-storage-fastapi

react11-storage(Firebase Storage)를 **React + FastAPI + MySQL**로 다시 구성한 예제입니다.
Firebase 프로젝트와 요금제 등록이 필요 없습니다.

- 이미지 파일: `backend/uploads` 폴더에 저장
- 파일 정보(폴더, 이름, 종류, 크기): MySQL `files` 테이블에 저장

## 준비물

- Python 3.10 이상, Node.js 20 또는 22 이상, MySQL 8

## 1. 데이터베이스 만들기 (처음 한 번)

`backend/schema.sql`의 비밀번호 `change_me`를 원하는 값으로 바꾼 뒤 실행합니다.
MySQL Workbench에서 파일을 열어 전체 실행해도 됩니다.

    cd backend
    mysql -u root -p

    mysql> source schema.sql
    mysql> exit

## 2. 백엔드 실행 (터미널 1)

    cd backend
    python -m venv .venv
    .venv\Scripts\activate
    pip install -r requirements.txt
    copy .env-sample .env
    uvicorn main:app --reload --port 8000

`.env`의 `DB_PASSWORD`를 1번에서 정한 비밀번호와 같게 맞춥니다.
macOS와 Linux는 `source .venv/bin/activate`, `cp .env-sample .env`를 사용합니다.
API 시험 화면: http://127.0.0.1:8000/docs

## 3. 프론트엔드 실행 (터미널 2)

    cd frontend
    npm install
    npm run dev

브라우저에서 http://localhost:5173 을 엽니다.

## API

| 방식 | 주소 | 하는 일 |
|---|---|---|
| POST | /api/files | 업로드 (folder, file) |
| GET | /api/files?folder=images | 폴더와 파일 목록 |
| GET | /api/files/{id}/content | 이미지 내용 |
| DELETE | /api/files/{id} | 삭제 |

## 알아둘 점

- PNG, JPG, GIF, WEBP만 5MB까지 올릴 수 있습니다.
- 같은 폴더에 같은 이름이 있으면 덮어쓰지 않고 거절합니다. Firebase Storage는 덮어씁니다.
- 로그인 기능이 없는 수업용 예제입니다. 인터넷에 공개하려면 인증과 HTTPS를 추가해야 합니다.
