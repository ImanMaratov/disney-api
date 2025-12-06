import { users } from '../../data/users'
import './Users.css'

function Users() {
	return (
		<div className='users-container'>
			<h1>Список наблюдений птиц</h1>
			<div className='users-grid'>
				{users.map((user, index) => (
					<div key={index} className='user-card'>
						<h2>{user.comName}</h2>
						<p>
							<strong>Научное название:</strong> {user.sciName}
						</p>
						<p>
							<strong>Количество:</strong> {user.howMany}
						</p>
						<p>
							<strong>Местоположение:</strong> {user.locName}
						</p>
						<p>
							<strong>Дата наблюдения:</strong> {user.obsDt}
						</p>
					</div>
				))}
			</div>
		</div>
	)
}

export default Users
