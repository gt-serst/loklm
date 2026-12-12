import { useCallback, useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ChatInput from './chat/ChatInput'
import Conversation from './chat/Conversation'
import Sidebar from './sidebar/Sidebar'

function App() {
	const [question, setQuestion] = useState([])
	const [currentConversationId, setCurrentConversationId] = useState()

	const handleSubmit = useCallback((e) => {
		e.preventDefault();
		const form = e.target;
		const formData = new FormData(form);
		const message = formData.get('message');
		setQuestion(question)
		console.log(question)
		setCurrentConversationId(0)
	}, [question])

	return (
	<>
		<h1>Hello React + Vite!</h1>
		<p>This is your first Vite-powered React app.</p>
		<Sidebar setCurrentConversationId={setCurrentConversationId}/>
		{currentConversationId &&
			<Conversation question={question} currentConversationId={currentConversationId}/>
		}
		{!currentConversationId &&
			<p>Pas de conversation ouverte</p>
		}
		<ChatInput handleSubmit={handleSubmit}/>
	</>
	)
}

export default App
