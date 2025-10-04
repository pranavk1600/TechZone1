import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Table,
  Navbar,
  Nav,
  Modal,
  Form,
  Spinner,
  Alert,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    stock: "",
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [showEditModal, setShowEditModal] = useState(false);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(true);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Admin Login
  const handleAdminLogin = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.post(
        "http://localhost:8080/api/admins/login",
        loginForm
      );
      if (res.status === 200) {
        setIsAdminLoggedIn(true);
        setShowLoginModal(false);
      }
    } catch (err) {
      console.error(err);
      setError("Invalid credentials! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch all data after login
  useEffect(() => {
    if (isAdminLoggedIn) {
      fetchProducts();
      fetchUsers();
      fetchOrders();
    }
  }, [isAdminLoggedIn]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/products");
      setProducts(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/users");
      setUsers(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/orders");
      setOrders(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const addProduct = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/api/products",
        newProduct,
        { headers: { "Content-Type": "application/json" } }
      );
      setProducts([...products, res.data]);
      setNewProduct({ name: "", price: "", description: "", stock: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (product) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };

  const updateProduct = async () => {
    try {
      const res = await axios.put(
        `http://localhost:8080/api/products/${editingProduct.id}`,
        editingProduct,
        { headers: { "Content-Type": "application/json" } }
      );
      setProducts(products.map((p) => (p.id === res.data.id ? res.data : p)));
      setEditingProduct(null);
      setShowEditModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setShowLoginModal(true);
    setLoginForm({ email: "", password: "" });
    setProducts([]);
    setUsers([]);
    setOrders([]);
    setActivePage("dashboard");
  };

  const renderDashboard = () => (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>TechZone Admin</Navbar.Brand>
          <Nav className="ms-auto">
            <Button variant="outline-light" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </Nav>
        </Container>
      </Navbar>

      <Container fluid className="mt-4">
        <Row>
          <Col md={2} className="bg-light p-3 border-end vh-100">
            <h5 className="mb-4">Menu</h5>
            <Nav className="flex-column">
              <Nav.Link
                active={activePage === "dashboard"}
                onClick={() => setActivePage("dashboard")}
              >
                Dashboard
              </Nav.Link>
              <Nav.Link
                active={activePage === "products"}
                onClick={() => setActivePage("products")}
              >
                Products
              </Nav.Link>
              <Nav.Link
                active={activePage === "users"}
                onClick={() => setActivePage("users")}
              >
                Users
              </Nav.Link>
              <Nav.Link
                active={activePage === "orders"}
                onClick={() => setActivePage("orders")}
              >
                Orders
              </Nav.Link>
            </Nav>
          </Col>

          <Col md={10} className="p-4">
            {activePage === "dashboard" && (
              <Card className="shadow-sm border-0 p-4 text-center">
                <h2>Welcome to Admin</h2>
                <p className="lead text-secondary">
                  Manage products, users, and orders efficiently.
                </p>
              </Card>
            )}

            {activePage === "products" && (
              <div>
                <h2 className="mb-3">Products</h2>
                {["name", "price", "description", "stock"].map((field) => (
                  <input
                    key={field}
                    type="text"
                    placeholder={field}
                    value={newProduct[field]}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, [field]: e.target.value })
                    }
                    className="form-control mb-2"
                  />
                ))}
                <Button onClick={addProduct} className="mt-2">
                  Add Product
                </Button>

                <Table striped bordered hover responsive className="mt-3">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Description</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center">
                          No products found.
                        </td>
                      </tr>
                    ) : (
                      products.map((p) => (
                        <tr key={p.id}>
                          <td>{p.id}</td>
                          <td>{p.name}</td>
                          <td>₹{p.price}</td>
                          <td>{p.description}</td>
                          <td>{p.stock}</td>
                          <td>
                            <Button
                              variant="warning"
                              size="sm"
                              onClick={() => startEdit(p)}
                            >
                              Edit
                            </Button>{" "}
                            <Button
                              variant="danger"
                              size="sm"
                              onClick={() => deleteProduct(p.id)}
                            >
                              Delete
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>
            )}

            {activePage === "users" && (
              <div>
                <h2 className="mb-3">Users</h2>
                <Table striped bordered hover responsive>
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Address</th>
                      <th>Pincode</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center">
                          No users found.
                        </td>
                      </tr>
                    ) : (
                      users.map((u) => (
                        <tr key={u.id}>
                          <td>{u.id}</td>
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                          <td>{u.phone}</td>
                          <td>{u.address}</td>
                          <td>{u.pincode}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>
            )}

            {activePage === "orders" && (
              <div>
                <h2 className="mb-3">Orders</h2>
                <Table striped bordered hover responsive>
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>User Name</th>
                      <th>Product Name</th>
                      <th>Quantity</th>
                      <th>Address</th>
                      <th>Pincode</th>
                      <th>Order Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center">
                          No orders found.
                        </td>
                      </tr>
                    ) : (
                      orders.map((o) => (
                        <tr key={o.id}>
                          <td>{o.id}</td>
                          <td>{o.userName}</td>
                          <td>{o.productName}</td>
                          <td>{o.quantity}</td>
                          <td>{o.address}</td>
                          <td>{o.pincode}</td>
                          <td>{new Date(o.orderTime).toLocaleString()}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>
            )}
          </Col>
        </Row>
      </Container>

      {/* Product Edit Modal */}
      {editingProduct && (
        <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Product</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {["name", "price", "description", "stock"].map((field) => (
              <input
                key={field}
                type="text"
                className="form-control mb-2"
                value={editingProduct[field]}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, [field]: e.target.value })
                }
              />
            ))}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditModal(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={updateProduct}>
              Update
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  );

  return (
    <div>
      {loading && (
        <div className="text-center mt-4">
          <Spinner animation="border" />
        </div>
      )}
      {error && <Alert variant="danger">{error}</Alert>}
      {isAdminLoggedIn ? renderDashboard() : null}

      {/* Admin Login Modal */}
      <Modal show={showLoginModal} backdrop="static" keyboard={false}>
        <Modal.Header>
          <Modal.Title>Admin Login</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mt-2">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleAdminLogin}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AdminDashboard;
