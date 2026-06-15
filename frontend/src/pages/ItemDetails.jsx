import { useEffect, useState } from "react";
import {
  useParams,
  Link,
  useNavigate
} from "react-router-dom";

import API from "../services/api";

function ItemDetails() {

  const { id } = useParams();

  const navigate =
    useNavigate();

  const [item, setItem] =
    useState(null);

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  useEffect(() => {

    fetchItem();

  }, []);

  const fetchItem = async () => {
    try {

      const response =
        await API.get(
          `/items/${id}`
        );

      setItem(
        response.data.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  const handleDelete =
    async () => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this item?"
        );

      if (!confirmDelete) {
        return;
      }

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await API.delete(
            `/items/${id}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        alert(
          response.data.message
        );

        navigate("/");

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Delete failed"
        );

      }
    };

  if (!item) {
    return (
      <div className="page-container">
        <div className="card">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  return (

    <div className="page-container">

      <div className="card">

        <h1
          style={{
            color: "#0891b2",
            marginBottom: "20px"
          }}
        >
          {item.title}
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            flexWrap: "wrap"
          }}
        >

          <span
            className={
              item.type === "lost"
                ? "lost-badge"
                : "found-badge"
            }
          >
            {item.type.toUpperCase()}
          </span>

          <span
            className={
              item.status === "pending"
                ? "pending-badge"
                : item.status === "approved"
                ? "approved-badge"
                : item.status === "claimed"
                ? "returned-badge"
                : "pending-badge"
            }
          >
            {item.status.toUpperCase()}
          </span>

        </div>

        <p
          style={{
            marginBottom: "15px"
          }}
        >
          <strong>
            Description:
          </strong>
          {" "}
          {item.description}
        </p>

        <p
          style={{
            marginBottom: "10px"
          }}
        >
          📍 {item.location}
        </p>

        <p
          style={{
            marginBottom: "10px"
          }}
        >
          <strong>
            Category ID:
          </strong>
          {" "}
          {item.category_id}
        </p>

        <p
          style={{
            marginBottom: "20px"
          }}
        >
          <strong>
            Item Owner ID:
          </strong>
          {" "}
          {item.user_id}
        </p>

        {user &&
          user.user_id === item.user_id && (

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap"
              }}
            >

              <Link
                to={`/items/edit/${id}`}
              >
                <button
                  style={{
                    width: "auto"
                  }}
                >
                  Edit Item
                </button>
              </Link>

              <button
                onClick={
                  handleDelete
                }
                style={{
                  width: "auto",
                  background:
                    "linear-gradient(135deg,#ef4444,#dc2626)"
                }}
              >
                Delete Item
              </button>

            </div>

          )}

      </div>

    </div>

  );
}

export default ItemDetails;