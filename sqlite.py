import sqlite3
from pathlib import Path
from platformdirs import user_data_dir

DB_PATH = Path(user_data_dir("lOKLM")) / "history.db"
# Mac: ~/Library/Application Support/lOKLM/history.db
# Windows: C:\Users\<you>\AppData\Local\lOKLM\history.db

def init_db():
	DB_PATH.parent.mkdir(parents=True, exist_ok=True)
	con = sqlite3.connect(DB_PATH)
	print("Db created or opened successfully.")
	try:

		con.execute("""CREATE TABLE IF NOT EXISTS conversations (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			topic TEXT,
			timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
		);""")
		con.execute("""CREATE TABLE IF NOT EXISTS messages (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			conversation_id INTEGER,
			timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
			sender TEXT,
			message TEXT,
			FOREIGN KEY (conversation_id) REFERENCES conversations (id) ON DELETE CASCADE
		);""")
		con.commit()
	finally:
		con.close()

def save_conversation(topic):
	con = sqlite3.connect(DB_PATH)
	try:
		cur = con.execute("INSERT INTO conversations (topic) VALUES (?)", (topic,))
		con.commit()
		return cur.lastrowid
	finally:
		con.close()

def save_message(conversation_id, sender, message):
	con = sqlite3.connect(DB_PATH)
	try:
		con.execute("INSERT INTO messages (conversation_id, sender, message) VALUES (?, ?, ?)", (conversation_id, sender, message))
		con.commit()
	finally:
		con.close()

def delete_conversation(conversation_id):
	con = sqlite3.connect(DB_PATH)
	try:
		con.execute("PRAGMA foreign_keys = ON")
		cur = con.execute("DELETE FROM conversations WHERE id=?;", (conversation_id,))
		con.commit()
		if cur.rowcount > 0:
			return True
		else:
			return False
	finally:
		con.close()

