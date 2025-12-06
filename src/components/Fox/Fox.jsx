import { useEffect, useState } from 'react'
import "./Fox.css"
function Fox() {
	const [foxImage, setFoxImage] = useState('')

	async function getFox() {
		try {
			const res = await fetch('https://randomfox.ca/floof/')
			const data = await res.json()
			setFoxImage(data.image)
		} catch (error) {
			console.log('Ошибка 404')
		}
	}

	useEffect(() => {
		getFox()
	}, [])

	return (
		<div>
			{foxImage && <img className='fox' src={foxImage} alt='Random Fox' />}
		</div>
	)
}

export default Fox
