import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ChatInput from './chat/ChatInput'
import Conversation from './chat/Conversation'
import Sidebar from './sidebar/Sidebar'

function App() {
	const [question, setQuestion] = useState([])
	const [currentConversationId, setCurrentConversationId] = useState(null)

	useEffect(() => {
		console.log(question)
		console.log(currentConversationId)
	}, [question, currentConversationId])

	return (
	<>
		<h1>Hello React + Vite!</h1>
		<p>This is your first Vite-powered React app.</p>
		<Sidebar setCurrentConversationId={setCurrentConversationId}/>
		{currentConversationId!=null &&
			<Conversation question={question} currentConversationId={currentConversationId}/>
		}
		{currentConversationId==null &&
			<p>Pas de conversation ouverte</p>
		}
		<ChatInput setQuestion={setQuestion} setCurrentConversationId={setCurrentConversationId}/>
	</>
	)
}

export default App
