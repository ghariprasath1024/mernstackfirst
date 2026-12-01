import React from "react";
import '../style/product.css';
import Navbar from "../Components/Navbar";
const Login = () => {
    return (
        <div>
            <Navbar />
            <div className="register-container" >
                <form className="register-form">
                    
                    <table>
                        <tr>
                            <td><h1>Login</h1></td>
                            <td><button type="button" className="admin-btn">Admin</button></td>
                        </tr>
                        <tr>
                            <td><label htmlFor="email" className="form-label">Email:</label></td>
                            <td><input type="email" id="email" name="email" /></td>
                        </tr>
                        <tr>
                            <td><label htmlFor="password" className="form-label">Password:</label></td>
                            <td><input type="password" id="password" name="password" /></td>
                        </tr>
                        {/* <tr>
                            <td><label htmlFor="isAdmin" className="form-label">Admin:</label></td>
                            <td><input type="checkbox" id="isAdmin" name="isAdmin" /></td>
                        </tr> */}
                        <tr>
                            <td><button type="reset" className="submit-btn">Reset</button></td>
                            <td><button type="submit" className="reset-btn">Login</button></td>
                        </tr>
                    </table>
                </form>
            </div>
            <div className="register-container" >
                <form className="register-form">
                    
                    <table>
                        <tr>
                            <td><h1>Admin</h1></td>
                            <td><button type="button" className="admin-btn">User</button></td>
                        </tr>
                        <tr>
                            <td><label htmlFor="username" className="form-label">Username:</label></td>
                            <td><input type="text" id="username" name="username" /></td>
                        </tr>
                        <tr>
                            <td><label htmlFor="password" className="form-label">Password:</label></td>
                            <td><input type="password" id="password" name="password" /></td>
                        </tr>
                        <tr>
                            <td><button type="reset" className="submit-btn">Reset</button></td>
                            <td><button type="button" className="admin-btn">Login</button></td>
                        </tr>
                        <tr>
                            
                        </tr>
                    </table>
                </form>
            </div>
        </div>
    );
}

export default Login;