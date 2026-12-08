import { useCallback, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ChatInput from './chat/ChatInput'
import Conversation from './chat/Conversation'

function App() {
	const [messages, setMessages] = useState([])

	const handleSubmit = useCallback((e) => {
		e.preventDefault();
		const form = e.target;
		const formData = new FormData(form);
		const message = formData.get('message');
		setMessages(messages)
		console.log(message)
		const newMessage = { role: "user", content: message };
		setMessages(prev => [...prev, newMessage]);
	}, [messages])

	return (
	<>
		<h1>Hello React + Vite!</h1>
		<p>This is your first Vite-powered React app.</p>
		<Conversation messages={messages}/>
		<ChatInput handleSubmit={handleSubmit}/>
	</>
	)
}

export default App
