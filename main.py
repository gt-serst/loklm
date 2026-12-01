from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from ollama_client import list_models, pull_model, chat_stream
from sqlite import delete_conversation
import shutil
import httpx
from config import OLLAMA_URL, MODEL

app = FastAPI()

def ollama_running():
	try:
		httpx.get(f"{OLLAMA_URL}/api/version", timeout=2)
		return True
	except httpx.HTTPError:
		return False

@app.get("/api/status")
def status():
	installed = shutil.which("ollama") is not None
	running = ollama_running()
	model_ready = running and any(m.startswith(MODEL) for m in list_models())
	return {"ollama_installed": installed, "ollama_running": running, "model_ready": model_ready}

@app.get("/api/chat")
async def chat(prompt: str):
	if not ollama_running():
		raise HTTPException(503, "Ollama is not running")
	return StreamingResponse(chat_stream(prompt), media_type="text/plain")

@app.post("/api/model/install")
def install_model():
	if not ollama_running():
		raise HTTPException(503, "Ollama is not running")
	return pull_model()

@app.delete("/api/conversations/{conversation_id}")
def delete(conversation_id: int):
	if not delete_conversation(conversation_id):
		raise HTTPException(404, "Conversation not found")
	return {"content": "Conversation deleted."}
