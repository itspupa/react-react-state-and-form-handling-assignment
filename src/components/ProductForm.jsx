import { useState } from "react";

function ProductForm() {
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [image, setImage] = useState("");
  const [imageError, setImageError] = useState(false);
  const [price, setPrice] = useState("");
  const [priceError, setPriceError] = useState(false);
  const [description, setDescription] = useState("");
  const [descriptionError, setDescriptionError] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);

  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    // Validate all fields first
    let hasErrors = false;

    if (name === "") {
      setNameError(true);
      hasErrors = true;
    } else {
      setNameError(false);
    }

    if (image === "") {
      setImageError(true);
      hasErrors = true;
    } else {
      setImageError(false);
    }

    if (price === "" || price <= 0) {
      setPriceError(true);
      hasErrors = true;
    } else {
      setPriceError(false);
    }

    if (description === "") {
      setDescriptionError(true);
      hasErrors = true;
    } else {
      setDescriptionError(false);
    }

    if (!validateEmail(email)) {
      setEmailError(true);
      hasErrors = true;
    } else {
      setEmailError(false);
    }

    // If there are errors, stop here
    if (hasErrors) {
      return;
    }

    // If no errors, submit the form
    const data = {
      name: name,
      price: price,
      image: image,
      description: description,
      email: email,
    };

    alert(JSON.stringify(data));

    // Reset/refresh the form after successful submission
    setName("");
    setImage("");
    setPrice("");
    setDescription("");
    setEmail("");
    setNameError(false);
    setImageError(false);
    setPriceError(false);
    setDescriptionError(false);
    setEmailError(false);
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
            value={name}
            onChange={(event) => {
              setName(event.target.value);
            }}
          />
        </label>
        {nameError && <p className="error-input">Name is required</p>}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={image}
            onChange={(event) => {
              setImage(event.target.value);
            }}
          />
        </label>
        {imageError && <p className="error-input">Image is required</p>}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={price}
            onChange={(event) => {
              setPrice(event.target.value);
            }}
          />
        </label>
        {priceError && <p className="error-input">Price is required</p>}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
            }}
            rows={4}
            cols={30}
          />
        </label>
        {descriptionError && (
          <p className="error-input">Description is required</p>
        )}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />
        </label>
        {emailError && <p className="error-input">Email is required</p>}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
