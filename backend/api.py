from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from typing import Literal
from pydantic import BaseModel
from loklm.backend.ollama_client import ollama_running, list_models, launch_ollama, pull_model, chat_stream
from loklm.backend.sqlite import delete_conversation
import shutil
from loklm.backend.config import MODEL

app = FastAPI()

class Message(BaseModel):
	role: Literal["system", "user", "assistant"]
	content: str

class ChatRequest(BaseModel):
	messages: list[Message]

@app.get("/api/status")
def status():
	installed = shutil.which("ollama") is not None
	running = ollama_running()
	model_ready = running and any(m.startswith(MODEL) for m in list_models())
	return {"ollama_installed": installed, "ollama_running": running, "model_ready": model_ready}

@app.post("/api/ollama/start")
def start_ollama():
	if not launch_ollama():
		raise HTTPException(503, "Could not start Ollama")
	return {"running": True}

@app.post("/api/chat")
async def chat(chat_request: ChatRequest):
	if not ollama_running():
		raise HTTPException(503, "Ollama is not running")
	messages = [message.model_dump() for message in chat_request.messages]
	return StreamingResponse(chat_stream(messages), media_type="application/x-ndjson")

@app.post("/api/model/install")
def install_model():
	if not ollama_running():
		raise HTTPException(503, "Ollama is not running")
	return StreamingResponse(pull_model(), media_type="application/x-ndjson")

@app.delete("/api/conversations/{conversation_id}")
def delete(conversation_id: int):
	if not delete_conversation(conversation_id):
		raise HTTPException(404, "Conversation not found")
	return {"content": "Conversation deleted."}
