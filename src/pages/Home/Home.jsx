import { Link } from 'react-router-dom'
import Disney from '../../components/Disney/Disney'
import Emoji from '../../components/emoji/Emoji'
import Fox from '../../components/Fox/Fox'
import Users from '../../components/users/Users'
import './Home.css'
function Home() {
	return (
		<div className='home'>
			<Link to={'/disney'}>
				<h1>Disney</h1>
			</Link>
			<Disney />
			<Link to={'/users'}>
				<h1>Users</h1>
			</Link>
			<Users />
			<Link to={'/emoji'}>
				<h1>Emoji</h1>
			</Link>
			<Emoji />
			<Link to={'/fox '}>
				<h1>Fox</h1>
			</Link>
			<Fox />
		</div>
	)
}

export default Home
