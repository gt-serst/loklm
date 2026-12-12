import ConversationMenu from './ConversationMenu'

function ConversationItem({ conversationId, conversationTopic, setCurrentConversationId }){
	return (
		<>
			<button onClick={() => setCurrentConversationId(conversationId)}>{conversationTopic}</button>
			<ConversationMenu/>
		</>
	)
}

export default ConversationItem
