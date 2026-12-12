import { useEffect } from 'react'
import Message from './Message'

function Conversation({ question, conversationId }){
	[currentConversation, setCurrentConversation] = useState([])
	useEffect(() => {
		response = "Paris"
		setCurrentConversation({sender:"user", message:{question}})
		setCurrentConversation({sender:"chatbot", message:{response}})
		console.log(conversationId)
	}, question, conversationId)
	return (
		<>
			{messagesHistory && (
			messagesHistory.map((message, i) => (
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
