import "./ConversationMenu.css"
import { useState } from 'react'

function ConversationMenu(){
	const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(!open);
  };
	function handleClick() {
		console.log("Thanks for clicking!");
	}
	return (
		<>
			<div className="dropdown">
				<button onClick={() => handleOpen()}>...</button>
				{open ? (
				<ul className="menu">
					<li className="menu-item">
						<button onClick={() => handleClick()}>Menu 1</button>
					</li>
					<li className="menu-item">
						<button onClick={() => handleClick()}>Menu 2</button>
					</li>
				</ul>
				) : null}
				{/* {open ? <div>Is Open</div> : <div>Is Closed</div>} */}
			</div>
		</>
	)
}

export default ConversationMenu
