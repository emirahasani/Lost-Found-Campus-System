import { useEffect, useState } from "react";
import API from "../services/api";

function CreateItem() {

  const [categories, setCategories] =
    useState([]);

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      type: "lost",
      location: "",
      date_lost_found: "",
      category_id: ""
    });

  useEffect(() => {

    fetchCategories();

  }, []);

  const fetchCategories = async () => {

    try {

      const response =
        await API.get("/categories");

      setCategories(
        response.data.data
      );

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await API.post(
          "/items",
          formData,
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

      setFormData({
        title: "",
        description: "",
        type: "lost",
        location: "",
        date_lost_found: "",
        category_id: ""
      });

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to create item"
      );

    }

  };

  return (

    <div className="page-container">

      <div className="hero-section">

        <h1>
          Report an Item
        </h1>

        <p>
          Help the SEEU community
          recover lost belongings.
        </p>

      </div>

      <div className="form-container">

        <h1>
          Create Item
        </h1>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <input
              type="text"
              name="title"
              placeholder="Item Title"
              value={formData.title}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <textarea
              name="description"
              placeholder="Item Description"
              value={formData.description}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="lost">
                Lost
              </option>

              <option value="found">
                Found
              </option>
            </select>

          </div>

          <div className="form-group">

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <input
              type="date"
              name="date_lost_found"
              value={formData.date_lost_found}
              onChange={handleChange}
            />

          </div>

          <div className="form-group">

            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
            >

              <option value="">
                Select Category
              </option>

              {categories.map(
                (category) => (

                  <option
                    key={
                      category.category_id
                    }
                    value={
                      category.category_id
                    }
                  >
                    {category.name}
                  </option>

                )
              )}

            </select>

          </div>

          <button type="submit">
            Create Item
          </button>

        </form>

      </div>

    </div>

  );

}

export default CreateItem;