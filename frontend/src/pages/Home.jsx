import { useEffect, useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import API from "../services/api";

import {
  Search,
  Package,
  CircleAlert,
  CheckCircle
} from "lucide-react";

function Home() {

  const navigate = useNavigate();

  const [items, setItems] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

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

  const filteredItems =
    items.filter((item) => {

      const matchesSearch =

        item.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        item.description
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesFilter =

        filter === "all"
          ? true
          : item.type === filter;

      return (
        matchesSearch &&
        matchesFilter
      );

    });

  return (

    <div className="page-container">

      <div className="hero-section">

        <Search size={60} />

        <h1>
          SEEU Lost & Found
        </h1>

        <p>
          Find lost items faster and help students
          reconnect with their belongings.
        </p>

        <div className="hero-buttons">

          <button
            className="hero-btn"
            onClick={() =>
              navigate("/create-item")
            }
          >
            Report Item
          </button>

          <button
            className="hero-btn secondary"
            onClick={() =>
              window.scrollTo({
                top: 700,
                behavior: "smooth"
              })
            }
          >
            Browse Items
          </button>

        </div>

      </div>

      <div className="home-stats-grid">

        <div className="stat-card">

          <Package size={35} />

          <h3>
            {items.length}
          </h3>

          <p>
            Total Items
          </p>

        </div>

        <div className="stat-card">

          <CircleAlert size={35} />

          <h3>
            {
              items.filter(
                item =>
                  item.type === "lost"
              ).length
            }
          </h3>

          <p>
            Lost Items
          </p>

        </div>

        <div className="stat-card">

          <CheckCircle size={35} />

          <h3>
            {
              items.filter(
                item =>
                  item.type === "found"
              ).length
            }
          </h3>

          <p>
            Found Items
          </p>

        </div>

      </div>
 
<br></br>

      <div className="search-section">

        <input
          type="text"
          placeholder="🔎 Search items..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="search-input"
        />

        <div className="filter-buttons">

          <button
            className={
              filter === "all"
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() =>
              setFilter("all")
            }
          >
            All
          </button>

          <button
            className={
              filter === "lost"
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() =>
              setFilter("lost")
            }
          >
            Lost
          </button>

          <button
            className={
              filter === "found"
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() =>
              setFilter("found")
            }
          >
            Found
          </button>

        </div>

      </div>

      {filteredItems.length === 0 ? (

        <p
          style={{
            color: "white",
            textAlign: "center"
          }}
        >
          No items found.
        </p>

      ) : (

        filteredItems.map((item) => (

          <div
            key={item.item_id}
            className="card"
          >

            <h2 className="item-title">

              <Link
                to={`/items/${item.item_id}`}
              >
                {item.title}
              </Link>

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

            </div>

            <p>
              📍 {item.location}
            </p>

           <div
  style={{
    marginTop: "10px"
  }}
>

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

          </div>

        ))

      )}

    </div>

  );
}

export default Home;