import React from "react";
import '../style/Admin.css';
const Admin = () => {
  return (
    <div>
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
                  <a class="nav-link active" aria-current="page" href="#">Logout</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <nav className="navbar bg-light">
          <div className="container-fluid justify-content-center">
            <a className="navbar-brand d-flex align-items-center fw-bold fs-4 text-dark m-0" href="#">
              <span>Welcome Admin</span>
            </a>
          </div>
        </nav>
        <div className="admin-container d-flex justify-content-center gap-3 my-3">
          <button className="btn btn-primary ">Product</button>
          <button className="btn btn-primary">User</button>
        </div>
        <form className="product-form">
          <table>
            <tr>
              <td>Name</td>
              <td>description</td>
              <td>Price</td>
              <td>Stock</td>
              <td>Image</td>
              <td>Update</td>
              <td>Delete</td>
            </tr>
            <tr>
              <td>Name</td>
              <td>description</td>
              <td>Price</td>
              <td>Stock</td>
              <td>Image</td>
              <td><button>Update</button></td>
              <td><button>Delete</button></td>
            </tr>
          </table>
        </form>

        <form className="user-form">
          <table>
            <tr>
              <td>Name</td>
              <td>email</td>
              <td>Password</td>
              <td>Is Admin</td>
              <td>Update</td>
              <td>Delete</td>
            </tr>
            <tr>
              <td>NName</td>
              <td>email</td>
              <td>Password</td>
              <td>Is Admin</td>
              <td><button>Update</button></td>
              <td><button>Delete</button></td>
            </tr>
          </table>
        </form>
      </div>
    </div>
  );
}
export default Admin;