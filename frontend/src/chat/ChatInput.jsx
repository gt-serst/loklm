function ChatInput({ setQuestion, setCurrentConversationId }) {
	function handleSubmit(e) {
		e.preventDefault();
		const form = e.target;
		const formData = new FormData(form);
		const message = formData.get('message');
		setQuestion({ sender: "user", message: message })
		setCurrentConversationId(2)
	}
	return (
	<>
		<form onSubmit={handleSubmit}>
			<input name="message" />
			<button type="submit">Ask</button>
		</form>
	</>
	)

}

export default ChatInput
