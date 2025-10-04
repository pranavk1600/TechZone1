import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button, Nav } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const UserDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState({
    id: null,
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    pincode: ""
  });
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState(""); // ✅ Blank initially
  const [activePage, setActivePage] = useState("products");

  // Load products
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  // Load user's orders after login
  useEffect(() => {
    if (isLoggedIn) fetchOrders();
  }, [isLoggedIn]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/orders/user/${user.id}`);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Register new user
  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:8080/api/users/signup", user);
      alert("Registration successful! Please log in.");
      setUser({ id: null, name: "", email: "", password: "", phone: "", address: "", pincode: "" });
    } catch (err) {
      console.error(err);
      alert("Registration failed.");
    }
  };

  // User login
  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/users/login", loginForm);
      setUser(res.data);
      setIsLoggedIn(true);
      alert("Login successful!");
    } catch (err) {
      console.error(err);
      alert("Login failed.");
    }
  };

  // Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser({ id: null, name: "", email: "", password: "", phone: "", address: "", pincode: "" });
    setLoginForm({ email: "", password: "" });
    setActivePage("products");
    setSelectedProduct(null);
    setOrders([]);
    setOrderQuantity("");
  };

  // Place order
  const handleOrder = async () => {
    if (!selectedProduct) return;

    const quantity = orderQuantity === "" ? 1 : parseInt(orderQuantity); // Default 1 if blank

    try {
      const orderData = {
        userId: user.id,
        userName: user.name,
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        quantity: quantity,
        address: user.address,
        pincode: user.pincode
      };
      await axios.post("http://localhost:8080/api/orders", orderData);
      alert("Order placed successfully!");
      setSelectedProduct(null);
      setOrderQuantity(""); // Reset input to blank
      fetchOrders();
      setActivePage("orders");
    } catch (err) {
      console.error(err);
      alert("Failed to place order.");
    }
  };

  // Delete order
  const handleDeleteOrder = async (orderId) => {
    try {
      await axios.delete(`http://localhost:8080/api/orders/${orderId}`);
      setOrders(prevOrders => prevOrders.filter(o => o.id !== orderId));
      alert("Order deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete order.");
    }
  };

  // Login/Register UI
  if (!isLoggedIn) {
    return (
      <div className="container mt-4">
        <div className="card p-4 mb-4">
          <h2 className="mb-3">User Login</h2>
          <input
            type="email"
            placeholder="Email"
            className="form-control mb-2"
            value={loginForm.email}
            onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            value={loginForm.password}
            onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
          />
          <button className="btn btn-primary w-100 mb-3" onClick={handleLogin}>Login</button>

          <h4 className="mt-4">Or Register</h4>
          <input
            type="text"
            placeholder="Name"
            className="form-control mb-2"
            value={user.name}
            onChange={e => setUser({ ...user, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            className="form-control mb-2"
            value={user.email}
            onChange={e => setUser({ ...user, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            className="form-control mb-2"
            value={user.password}
            onChange={e => setUser({ ...user, password: e.target.value })}
          />
          <input
            type="text"
            placeholder="Phone"
            className="form-control mb-2"
            value={user.phone}
            onChange={e => setUser({ ...user, phone: e.target.value })}
          />
          <input
            type="text"
            placeholder="Address"
            className="form-control mb-2"
            value={user.address}
            onChange={e => setUser({ ...user, address: e.target.value })}
          />
          <input
            type="text"
            placeholder="Pincode"
            className="form-control mb-3"
            value={user.pincode}
            onChange={e => setUser({ ...user, pincode: e.target.value })}
          />
          <button className="btn btn-success w-100" onClick={handleRegister}>Register</button>
        </div>
      </div>
    );
  }

  // Logged-in UI
  return (
    <Container fluid className="mt-4">
      <Row>
        {/* Side Menu */}
        <Col md={2} className="bg-light p-3 border-end vh-100">
          <h5 className="mb-4">Hello, {user.name}</h5>
          <Nav className="flex-column">
            <Nav.Link
              active={activePage === "products"}
              onClick={() => setActivePage("products")}
            >
              Products
            </Nav.Link>
            <Nav.Link
              active={activePage === "orders"}
              onClick={() => setActivePage("orders")}
            >
              Your Orders
            </Nav.Link>
            <Button variant="outline-danger" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </Nav>
        </Col>

        {/* Main Content */}
        <Col md={10} className="p-4">
          {/* Products Section */}
          {activePage === "products" && (
            <div>
              <h3>Products</h3>
              <Row>
                {products.map(p => (
                  <Col md={6} key={p.id} className="mb-3">
                    <Card className="p-3 shadow-sm">
                      <h5>{p.name}</h5>
                      <p>Price: ₹{p.price}</p>
                      <p>{p.description}</p>
                      <Button variant="primary" onClick={() => setSelectedProduct(p)}>
                        Order
                      </Button>
                    </Card>
                  </Col>
                ))}
              </Row>

              {selectedProduct && (
                <Card className="p-3 mt-3 shadow-sm">
                  <h5>Ordering: {selectedProduct.name}</h5>
                  <input
                    type="number"
                    min="1"
                    placeholder="Quantity" // ✅ Blank placeholder
                    value={orderQuantity}
                    className="form-control mb-2"
                    onChange={e => setOrderQuantity(e.target.value)}
                  />
                  <Button className="btn btn-success w-100" onClick={handleOrder}>
                    Confirm Order
                  </Button>
                  <Button
                    className="btn btn-secondary w-100 mt-2"
                    onClick={() => { setSelectedProduct(null); setOrderQuantity(""); }}
                  >
                    Cancel
                  </Button>
                </Card>
              )}
            </div>
          )}

          {/* Orders Section */}
          {activePage === "orders" && (
            <div>
              <h3>Your Orders</h3>
              {orders.length === 0 ? (
                <p>No orders yet.</p>
              ) : (
                orders.map(o => (
                  <Card key={o.id} className="p-3 mb-3 shadow-sm">
                    <Row>
                      <Col md={6}>
                        <h5>{o.productName}</h5>
                        <p>Quantity: {o.quantity}</p>
                      </Col>
                      <Col md={6}>
                        <p><strong>Address:</strong> {o.address}, {o.pincode}</p>
                        <p><strong>Order Time:</strong> {new Date(o.orderTime).toLocaleString()}</p>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteOrder(o.id)}
                        >
                          Delete
                        </Button>
                      </Col>
                    </Row>
                  </Card>
                ))
              )}
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default UserDashboard;
