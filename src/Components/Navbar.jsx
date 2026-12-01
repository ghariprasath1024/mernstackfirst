import React from 'react'
import {Link} from 'react-router-dom'
function Navbar() {
    return (
        <div>
            <nav class="navbar navbar-expand-lg navbar-light bg-light">
                <div class="container-fluid">
                    <a class="navbar-brand d-flex align-items-center fw-bold fs-4 text-dark" href="#">
                        <span>B</span>
                        <span class="badge rounded-pill bg-primary mx-1 fs-6">TO</span>
                        <span>C</span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
                        <ul class="navbar-nav">
                            <li class="nav-item">
                                <Link class="nav-link" to="/">Home</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link" to="/Cart">Cart</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link" to="/Register">Register</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link" to="/Login">Login</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            <nav className="navbar bg-light">
                <div className="container-fluid justify-content-center">
                    <a className="navbar-brand d-flex align-items-center fw-bold fs-4 text-dark m-0" href="#">
                        <span>Welcome to  B</span>
                        <span className="badge rounded-pill bg-primary mx-1 fs-6">TO</span>
                        <span>C</span>
                    </a>
                </div>
            </nav>
        </div>
    )
}

export default Navbar;