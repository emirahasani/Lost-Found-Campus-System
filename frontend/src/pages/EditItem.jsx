import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function EditItem() {

  const { id } = useParams();

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      location: ""
    });

  useEffect(() => {

    fetchItem();

  }, []);

  const fetchItem = async () => {

    try {

      const response =
        await API.get(
          `/items/${id}`
        );

      setFormData({
        title:
          response.data.data.title,
        description:
          response.data.data.description,
        location:
          response.data.data.location
      });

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
        await API.put(
          `/items/${id}`,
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

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Update failed"
      );

    }

  };

  return (

    <div className="page-container">

      <div className="hero-section">

        <h1>
          Edit Item
        </h1>

        <p>
          Update information about
          your reported item.
        </p>

      </div>

      <div className="form-container">

        <h1>
          Update Item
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

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
            />

          </div>

          <button type="submit">
            Update Item
          </button>

        </form>

      </div>

    </div>

  );

}

export default EditItem;