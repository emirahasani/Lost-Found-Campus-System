import { useEffect, useState } from "react";
import API from "../services/api";

function AdminPanel() {

  const [items, setItems] =
    useState([]);

    const [search, setSearch] =
  useState("");

  useEffect(() => {

    fetchItems();

  }, []);

  const fetchItems = async () => {

    try {

      const response =
        await API.get("/items");

      setItems(
        response.data.data
      );

    } catch (error) {

      console.log(error);

    }

  };

  const updateStatus =
    async (
      itemId,
      status
    ) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await API.put(
          `/items/${itemId}/status`,
          {
            status
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

        fetchItems();

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Status update failed"
        );

      }

    };

    const deleteItem =
  async (itemId) => {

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
        `/items/${itemId}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      fetchItems();

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Delete failed"
      );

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

        <h1>
          Admin Panel
        </h1>

        <p>
          Manage all reported items
        </p>

        <div
  className="stats-grid"
  style={{
    marginTop: "30px"
  }}
>

  <div className="stat-card">
    <h3>{items.length}</h3>
    <p>Total Items</p>
  </div>

  <div className="stat-card">
    <h3>
      {
        items.filter(
          i => i.status === "pending"
        ).length
      }
    </h3>
    <p>Pending</p>
  </div>

  <div className="stat-card">
    <h3>
      {
        items.filter(
          i => i.status === "approved"
        ).length
      }
    </h3>
    <p>Approved</p>
  </div>
  <div className="stat-card">
  <h3>
    {
      items.filter(
        i => i.status === "claimed"
      ).length
    }
  </h3>
  <p>Claimed</p>
</div>

<div className="stat-card">
  <h3>
    {
      items.filter(
        i => i.status === "rejected"
      ).length
    }
  </h3>
  <p>Rejected</p>
</div>

</div>

      </div>

<div
  style={{
    marginBottom: "25px"
  }}
>

  <input
    type="text"
    placeholder="🔍 Search items..."
    value={search}
    onChange={(e) =>
      setSearch(
        e.target.value
      )
    }
  />

</div>

      {items.length === 0 ? (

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

            <p>
              {item.description}
            </p>

            <br />

            <p>
              📍 {item.location}
            </p>

            <div
  style={{
    display: "flex",
    gap: "10px",
    marginTop: "10px",
    marginBottom: "10px"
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

            <br />

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap"
              }}
            >

              <button
                style={{
                  width: "auto"
                }}
                onClick={() =>
                  updateStatus(
                    item.item_id,
                    "approved"
                  )
                }
              >
                Approve
              </button>

              <button
                style={{
                  width: "auto",
                  background:
                    "linear-gradient(135deg,#ef4444,#dc2626)"
                }}
                onClick={() =>
                  updateStatus(
                    item.item_id,
                    "rejected"
                  )
                }
              >
                Reject
              </button>

              <button
                style={{
                  width: "auto",
                  background:
                    "linear-gradient(135deg,#3b82f6,#2563eb)"
                }}
                onClick={() =>
                  updateStatus(
                    item.item_id,
                    "claimed"
                  )
                }
              >
                Claimed
              </button>

              <button
  style={{
    width: "auto",
    background:
      "linear-gradient(135deg,#7c3aed,#5b21b6)"
  }}
  onClick={() =>
    deleteItem(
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

export default AdminPanel;