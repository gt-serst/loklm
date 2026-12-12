function ConversationMenu(){
	handleClick = () => {
		console.log("Suppression de la conversation")
	}
	return (
		<>
			<button onClick={handleClick()}>Delete</button>
		</>
	)
}

export default ConversationMenu
