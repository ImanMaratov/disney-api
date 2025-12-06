import { useEffect, useState } from 'react'
import './Emoji.css'

function Emoji() {
	const [emojis, setEmojis] = useState([])

	async function getEmoji() {
		try {
			const res = await fetch('https://emojihub.yurace.pro/api/all')
			const data = await res.json()
			setEmojis(data) 
		} catch (error) {
			console.log('Ошибка 404', error)
		}
	}

	useEffect(() => {
		getEmoji()
	}, [])

	return (
		<div className='emoji-container'>
			{emojis.map((item, index) => (
				<div key={index} className='emoji-card'>
					<div>
						<strong>Name:</strong> {item.name}
					</div>
					<div>
						<strong>Category:</strong> {item.category}
					</div>
					<div>
						<strong>Group:</strong> {item.group}
					</div>
				</div>
			))}
		</div>
	)
}

export default Emoji
