import { useState, useEffect } from 'react'
import NewConversationButton from './NewConversationButton'
import ConversationItem from './ConversationItem'

function Sidebar({ setCurrentConversationId }){
	const [conversationsList, setConversationsList] = useState([{"id":0, "topic":"This is a topic"}, {"id":1, "topic":"This is another one"}])

	// useEffect(() => {
	// 	fetch("https://yourapi.com/destinations")
	// 	.then(response => response.json())
	// 	.then(data => setConversationsList(data))
	// 	.catch(error => console.error("Error fetching destinations:", error));
	// }, []);

	return (
		<>
			<NewConversationButton setCurrentConversationId={setCurrentConversationId}/>
			{conversationsList && (
				conversationsList.map((conversation, i) => (
				<span key={i}><ConversationItem conversationId={conversation.id} conversationTopic={conversation.topic} setCurrentConversationId={setCurrentConversationId}/></span>
			)))}
		</>
	)
}

export default Sidebar
