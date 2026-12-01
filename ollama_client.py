import json
from ollama import AsyncClient
from config import OLLAMA_URL, MODEL

client = AsyncClient(host=OLLAMA_URL)

def list_models():
	return [m.model for m in client.list().models]

async def pull_model(model=MODEL):
	for p in client.pull(model, stream=True):
		yield json.dumps({"status": p.status, "total": p.total, "completed": p.completed}) + "\n"

async def chat_stream(prompt, model=MODEL):
	try:
		async for chunk in await client.chat(
			model=model,
			messages=[{"role": "user", "content": prompt}],
			stream=True
		):
			print(chunk["message"]["content"], end="")
	except client.ResponseError as e:
		print(e.status_code, e.error)
