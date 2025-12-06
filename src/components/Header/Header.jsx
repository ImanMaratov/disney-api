import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
	return (
		<div className='header'>
			<Link to={'/'}>Home</Link>
			<Link to={'/disney'}>Disney</Link>
			<Link to={'/users'}>Users</Link>
			<Link to={'/fox'}>Fox</Link>
			<Link to={'/emoji'}>Emoji</Link>
			<Link to={'/contact'}>Contact</Link>
			<Link to={'/about'}>About</Link>
		</div>
	)
}

export default Header
