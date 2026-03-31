import { useNavigate } from 'react-router-dom'

function Header() {
	const navigate = useNavigate()

	return (
		<nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
			<div className="container">
				<button
					className="navbar-brand btn btn-link text-white text-decoration-none p-0"
					onClick={() => navigate('/')}
				>
					Chicken Kadai
				</button>
				<div className="d-flex flex-wrap gap-2">
					<button className="btn btn-outline-light" onClick={() => navigate('/')}>
						Home
					</button>
					<button className="btn btn-outline-light" onClick={() => navigate('/about')}>
						About
					</button>
					<button className="btn btn-outline-light" onClick={() => navigate('/contact')}>
						Contact
					</button>
					<button className="btn btn-outline-light" onClick={() => navigate('/footer')}>
						Footer
					</button>
					
				</div>
			</div>
		</nav>
	)
}

export default Header
