import React, { useEffect, useState } from "react";
import { useAuth } from "../context/GlobalState";
import { db } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import "./Orders.css";

const Orders = () => {
  const { state } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!state.user) return;

      const ordersRef = collection(db, "users", state.user.uid, "orders");
      const q = query(ordersRef, orderBy("created", "desc"));

      const snapshot = await getDocs(q);

      const fetchedOrders = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(fetchedOrders);
    };

    fetchOrders();
  }, [state.user]);

  return (
    <div className="orders">
      <h1>Your Orders</h1>

      {orders.length === 0 ? (
        <p className="no-orders">You have no orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order">
            <h3>Order ID: {order.id}</h3>
            <p className="order-date">
              {order.created?.toDate().toLocaleString()}
            </p>

            <div className="order-items">
              {order.basket.map((item, index) => (
                <div key={index} className="order-item">
                  <img src={item.image} alt={item.title} />
                  <div>
                    <p className="title">{item.title}</p>
                    <p className="price">${item.price}</p>
                    <p className="rating">{"⭐".repeat(item.rating)}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="order-total">Total: ${order.amount}</h3>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;