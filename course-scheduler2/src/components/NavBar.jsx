import { NavLink, useNavigate, Link } from 'react-router-dom';

function NavBar() {
    const isLoggedIn = !!localStorage.getItem('accessToken')
    const navigate = useNavigate()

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

                        <li className="nav-item">
                        {isLoggedIn
                            ? <NavLink className="nav-link" to="/login" onClick={handleLogout}>Logout</NavLink>
                            : <NavLink className="nav-link" as={Link} to="/login">Login</NavLink>
                        }
                        </li>

                        <li className="nav-item">
                        <NavLink className="nav-link" as={Link} to="/register">Register</NavLink>
                        </li>


                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;

