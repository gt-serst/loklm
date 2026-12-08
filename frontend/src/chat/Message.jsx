function Message({id, message}) {
	return (
		<>
			<p>{id}:{message.role}-{message.content}</p>
		</>
	)
}

export default Message
