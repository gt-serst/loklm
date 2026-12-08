function ChatInput({ handleSubmit }) {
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
