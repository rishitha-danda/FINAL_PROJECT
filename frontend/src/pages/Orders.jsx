import { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    userId: "",
    productId: "",
    quantity: 1,
    price: 0,
  });

  const fetchData = async () => {
    try {
      const ordersRes = await api.get("/orders");
      const usersRes = await api.get("/users");
      const productsRes = await api.get("/products");

      setOrders(ordersRes.data);
      setUsers(usersRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const selectedProduct = products.find(
      (p) => p._id === formData.productId
    );

    const total =
      selectedProduct.price * Number(formData.quantity);

    try {
      await api.post("/orders", {
        userId: formData.userId,
        products: [
          {
            productId: formData.productId,
            quantity: Number(formData.quantity),
            price: selectedProduct.price,
          },
        ],
        totalAmount: total,
        status: "pending",
      });

      fetchData();

      setFormData({
        userId: "",
        productId: "",
        quantity: 1,
        price: 0,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const deleteOrder = async (id) => {
    try {
      await api.delete(`/orders/${id}`);
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Orders
      </h1>

      <form
        onSubmit={handleSubmit}
        className="border p-4 rounded mb-8 space-y-3"
      >
        <select
          className="border p-2 w-full"
          value={formData.userId}
          onChange={(e) =>
            setFormData({
              ...formData,
              userId: e.target.value,
            })
          }
        >
          <option value="">Select User</option>

          {users.map((user) => (
            <option
              key={user._id}
              value={user._id}
            >
              {user.name}
            </option>
          ))}
        </select>

        <select
          className="border p-2 w-full"
          value={formData.productId}
          onChange={(e) =>
            setFormData({
              ...formData,
              productId: e.target.value,
            })
          }
        >
          <option value="">Select Product</option>

          {products.map((product) => (
            <option
              key={product._id}
              value={product._id}
            >
              {product.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={formData.quantity}
          onChange={(e) =>
            setFormData({
              ...formData,
              quantity: e.target.value,
            })
          }
          className="border p-2 w-full"
        />

        <button
          type="submit"
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Create Order
        </button>
      </form>

      <div className="grid gap-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="border p-4 rounded shadow"
          >
            <h2 className="font-bold">
              {order.userId?.name}
            </h2>

            <p>
              Product:
              {" "}
              {order.products[0]?.productId?.name}
            </p>

            <p>
              Quantity:
              {" "}
              {order.products[0]?.quantity}
            </p>

            <p>
              Total:
              {" "}
              ₹{order.totalAmount}
            </p>

            <p>Status: {order.status}</p>

            <button
              onClick={() =>
                deleteOrder(order._id)
              }
              className="bg-red-500 text-white px-3 py-1 rounded mt-3"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;