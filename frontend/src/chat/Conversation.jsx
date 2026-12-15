import { useState, useEffect } from 'react'
import Message from './Message'

function Conversation({ question, currentConversationId }){
	const [currentConversation, setCurrentConversation] = useState([])
	const [messageHistory, setMessageHistory] = useState([])

	useEffect(() => {
		if (question.length!=0){
		setCurrentConversation([question, { sender: "chatbot", message: "This is the response to your question" }])
		}
		console.log(currentConversationId)
		if (currentConversationId == 0) {
			setCurrentConversation([
  { sender: "user", message: "What is the capital of France ?" },
  { sender: "chatbot", message: "Paris" },
]);
		}
		if (currentConversationId == 1) {
			setCurrentConversation([
  { sender: "user", message: "What is the capital of Belgium ?" },
  { sender: "chatbot", message: "Bruxelles" },
]);
		}
		console.log(currentConversationId)
	}, [currentConversationId])
	return (
		<>
			{messageHistory && (
			messageHistory.map((message, i) => (
				<span key={i}><Message id={i} message={message}/></span>
			)
			))}
			{currentConversation && (
				currentConversation.map((message, i) => (
					<span key={i}><Message id={i} message={message}/></span>
			)))}
		</>
	)
}

export default Conversation
