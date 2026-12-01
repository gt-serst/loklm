import sqlite3

db_name = "data/history.db"

con = sqlite3.connect(db_name)
print("Db created or opened successfully.")
cur = con.cursor()

cur.execute("""CREATE TABLE IF NOT EXISTS conversations (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	topic TEXT,
	timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
)""")
cur.execute("""CREATE TABLE IF NOT EXISTS messages (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	conversation_id INTEGER,
	timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
	sender TEXT,
	message TEXT,
	FOREIGN KEY (conversation_id) REFERENCES conversations (id)
)""")

con.commit()

def save_conversation(topic):
	cur.execute("""INSERT INTO conversations (topic)
	VALUES (?)
	""", (topic,))
	con.commit()

def save_message(conversation_id, sender, message):
	cur.execute("""INSERT INTO messages (conversation_id, sender, message)
		VALUES (?, ?, ?)
	""", (conversation_id, sender, message))
	con.commit()

def delete_conversation(conversation_id):
	try:
		cur.execute("""DELETE FROM messages WHERE conversation_id=?""", (conversation_id,))
		cur.execute("""DELETE FROM conversations WHERE id=?""", (conversation_id,))
		con.commit()
		return True
	except:
		return False

