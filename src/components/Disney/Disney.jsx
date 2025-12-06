import { useEffect, useState } from 'react'
import { apiClient } from '../../axios/apiClient'
import './Disney.css'

function Disney() {
	const [disney, setDisney] = useState([])

	async function getDisney() {
		try {
			const res = await apiClient.get('/')
			setDisney(res.data.data)
		} catch (error) {
			console.log('404 found')
		}
	}

	useEffect(() => {
		getDisney()
	}, [])

	return (
		<div className='disney-container'>
			{disney.map(item => (
				<div className='disney-card' key={item._id}>
					<h2>{item.name}</h2>
					<img src={item.imageUrl} alt={item.name} />

					{item.films.length > 0 && (
						<p>
							<strong>Films:</strong> {item.films.join(', ')}
						</p>
					)}

					{item.shortFilms.length > 0 && (
						<p>
							<strong>Short Films:</strong> {item.shortFilms.join(', ')}
						</p>
					)}

					{item.tvShows.length > 0 && (
						<p>
							<strong>TV Shows:</strong> {item.tvShows.join(', ')}
						</p>
					)}

					{item.videoGames.length > 0 && (
						<p>
							<strong>Video Games:</strong> {item.videoGames.join(', ')}
						</p>
					)}

					{item.parkAttractions.length > 0 && (
						<p>
							<strong>Park Attractions:</strong>{' '}
							{item.parkAttractions.join(', ')}
						</p>
					)}

					{item.allies.length > 0 && (
						<p>
							<strong>Allies:</strong> {item.allies.join(', ')}
						</p>
					)}

					{item.enemies.length > 0 && (
						<p>
							<strong>Enemies:</strong> {item.enemies.join(', ')}
						</p>
					)}

					<a href={item.url} target='_blank' rel='noopener noreferrer'>
						Подробнее
					</a>
				</div>
			))}
		</div>
	)
}

export default Disney
