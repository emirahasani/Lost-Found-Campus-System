import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

import {
  FolderOpen
} from "lucide-react";

function MyItems() {

  const [items, setItems] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {

    fetchMyItems();

  }, []);

  const fetchMyItems = async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await API.get(
          "/items/my-items",
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

      setItems(
        response.data.data
      );

    } catch (error) {

      console.log(error);

    }

  };

  const handleDelete =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete this item?"
        );

      if (!confirmDelete) {
        return;
      }

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await API.delete(
          `/items/${id}`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

        fetchMyItems();

      } catch (error) {

        console.log(error);

      }

    };

  const filteredItems =
    items.filter((item) =>

      item.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||

      item.description
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )

    );

  return (

    <div className="page-container">

      <div className="hero-section">

        <FolderOpen size={60} />

        <h1>
          My Items
        </h1>

        <p>
          Manage all items you
          have reported.
        </p>

      </div>

      <div className="stats-grid">

        <div className="stat-card">

          <FolderOpen size={35} />

          <h3>
            {items.length}
          </h3>

          <p>
            Total Items 
          </p>

        </div>

      </div>
 
<br></br>

      <div className="search-section">

        <input
          type="text"
          placeholder="🔎 Search my items..."
          className="search-input"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

      </div>

      {filteredItems.length === 0 ? (

        <div className="card">

          <h2>
            No items found
          </h2>

        </div>

      ) : (

        filteredItems.map((item) => (

          <div
            key={item.item_id}
            className="card"
          >

            <h2
              className="item-title"
            >
              {item.title}
            </h2>

            <p
              style={{
                marginTop: "10px",
                marginBottom: "15px"
              }}
            >
              {item.description}
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "10px",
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
                    : "returned-badge"
                }
              >
                {item.status.toUpperCase()}
              </span>

            </div>

            <p>
              📍 {item.location}
            </p>

            <br />

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap"
              }}
            >

              <Link
                to={`/items/edit/${item.item_id}`}
              >
                <button
                  style={{
                    width: "auto"
                  }}
                >
                  Edit
                </button>
              </Link>

              <button
                style={{
                  width: "auto",
                  background:
                    "linear-gradient(135deg,#ef4444,#dc2626)"
                }}
                onClick={() =>
                  handleDelete(
                    item.item_id
                  )
                }
              >
                Delete
              </button>

            </div>

          </div>

        ))

      )}

    </div>

  );
}

export default MyItems;