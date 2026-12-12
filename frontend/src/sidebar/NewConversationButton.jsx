function NewConversationButton({ setCurrentConversationId }){
	return (
		<>
			<button onClick = {() => setCurrentConversationId(null)}>+ New</button>
		</>
	)
}

export default NewConversationButton
