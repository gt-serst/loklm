import { useEffect } from 'react'

function Message({id, message}) {
	useEffect(() => {
		console.log(message)
	}, [message])
	return (
		<>
			<p>{id}:{message.sender}-{message.message}</p>
		</>
	)
}

export default Message
