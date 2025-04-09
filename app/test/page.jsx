'use client'

import { useState } from "react";

const page = () => {
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  const handleFileChange = (event) => {
    setImage(event.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!image) {
      setMessage('Please select an image to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('image', image);

    try {
      const res = await fetch('http://localhost:3000/api/test', {
        method: 'POST',
        body: formData,
      });

      // Check if the response is not empty and is JSON
      if (!res.ok) {
        setMessage('Error uploading file.');
        return;
      }

      const data = await res.json().catch(() => {
        setMessage('Invalid response from server.');
        return null;
      });

      if (data && data.success) {
        setMessage('File uploaded successfully!');
        console.log('File URL:', data.filePath); // This is the path to the uploaded image
      } else {
        setMessage('Error uploading file');
      }
    } catch (error) {
      setMessage('Error uploading file');
      console.error(error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
        className="bg-white"
          type="file"
          name="image"
          accept="image/*"
          onChange={handleFileChange}
        />
        <button className="bg-white" type="submit">Upload Image</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default page