import { Nav } from 'react-bootstrap'
import { NavLink, Link, useNavigate } from 'react-router-dom'

function NavBar() {
    const navigate = useNavigate()
    const isLoggedIn = !!localStorage.getItem('accessToken')

    function handleLogout() {
        localStorage.removeItem('accessToken')
        navigate('/login')
    }


    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">
                    Aurora CS Course Scheduler
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" end>
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about">
                                About
                            </NavLink>
                        </li>

                        {isLoggedIn
                            ? <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
                            : <Nav.Link as={Link} to="/login">Login</Nav.Link>
                        }
                        <Nav.Link as={Link} to="/register">Register</Nav.Link>

                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;

