# BookStore RAG Project

Full Stack BookStore Application with:

- ASP.NET Core Backend
- React Frontend
- RAG QA System (FastAPI + LangChain)
- Vector Search Integration

## Setup Instructions

### Backend
cd backend
dotnet run

### Frontend
cd frontend
npm install
npm start

### RAG System
cd rag-qa-system/backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
