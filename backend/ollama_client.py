import json
import subprocess
import httpx
import time
import shutil
from ollama import Client, AsyncClient, ResponseError
from loklm.backend.config import OLLAMA_URL, MODEL

sync_client = Client(host=OLLAMA_URL)
async_client = AsyncClient(host=OLLAMA_URL)

def ollama_running():
	try:
		httpx.get(f"{OLLAMA_URL}/api/version", timeout=2)
		return True
	except httpx.HTTPError:
		return False

def list_models():
	return [m.model for m in sync_client.list().models]

def launch_ollama():
	if ollama_running():
		return True

	if shutil.which("ollama") is None:
		return False

	subprocess.Popen(
		["ollama", "serve"],
		stdout=subprocess.DEVNULL,
		stderr=subprocess.DEVNULL,
	)

	time.sleep(5)

	if ollama_running():
		return True
	else:
		return False

async def pull_model(model=MODEL):
	async for p in await async_client.pull(model, stream=True):
		yield json.dumps({"status": p.status, "total": p.total, "completed": p.completed}) + "\n"

async def chat_stream(messages, model=MODEL):
	try:
		async for chunk in await async_client.chat(model=model, messages=messages, stream=True):
			yield json.dumps({"content": chunk["message"]["content"]}) + "\n"
	except ResponseError as e:
		yield json.dumps({"error": e.error}) + "\n"
