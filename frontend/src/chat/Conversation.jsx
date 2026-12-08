import Message from './Message'

function Conversation({ messages }){
	return (
		<>
			{messages && (
			messages.map((message, i) => (
				<span key={i}><Message id={i} message={message}/></span>
			)
			))}
		</>
	)
}

export default Conversation
