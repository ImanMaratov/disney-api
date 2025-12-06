import { createBrowserRouter } from 'react-router-dom'
import Disney from './components/Disney/Disney'
import Emoji from './components/emoji/Emoji'
import Fox from './components/Fox/Fox'
import Users from './components/Users/Users'
import Layout from './layout/Layout'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Home from './pages/Home/Home'

export const myRouter = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{ path: '/', element: <Home /> },
			{ path: '/about', element: <About /> },
			{ path: '/contact', element: <Contact /> },
			{ path: '/disney', element: <Disney /> },
			{ path: '/fox', element: <Fox /> },
			{ path: '/emoji', element: <Emoji /> },
			{ path: '/users', element: <Users /> },
		],
	},
])
