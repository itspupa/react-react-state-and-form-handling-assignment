import { useState } from "react";

function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {
      name: "",
      image: "",
      price: "",
      description: "",
      email: ""
    };

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    // Image validation
    if (!formData.image.trim()) {
      newErrors.image = "Image is required.";
    }

    // Price validation
    if (!formData.price) {
      newErrors.price = "Price is required.";
    } else if (parseFloat(formData.price) < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Invalid email format.";
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const productData = {
        name: formData.name,
        price: parseFloat(formData.price),
        image: formData.image,
        description: formData.description,
        email: formData.email
      };
      
      alert(JSON.stringify(productData, null, 2));
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name}
            onChange={handleInputChange}
          />
        </label>
        {errors.name && <div className="error-message">{errors.name}</div>}
      </div>

      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={formData.image}
            onChange={handleInputChange}
          />
        </label>
        {errors.image && <div className="error-message">{errors.image}</div>}
      </div>

      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleInputChange}
          />
        </label>
        {errors.price && <div className="error-message">{errors.price}</div>}
      </div>

      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter description here"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && <div className="error-message">{errors.description}</div>}
      </div>

      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={formData.email}
            onChange={handleInputChange}
          />
        </label>
        {errors.email && <div className="error-message">{errors.email}</div>}
      </div>

      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
