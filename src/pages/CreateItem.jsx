import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../Firebase/FirebaseConfig";

function CreateItem() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) return alert("Please fill all fields");

    try {
      await addDoc(collection(db, "items"), {
        title: title,
        description: description,
        createdAt: new Date() // Useful for sorting later!
      });
      alert("Item Added Successfully!");
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>Create New Item</h2>
      <form onSubmit={handleSubmit}>
        <input 
          style={{ width: '100%', marginBottom: '10px' }}
          type="text" placeholder="Title" value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea 
          style={{ width: '100%', marginBottom: '10px' }}
          placeholder="Description" value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}

export default CreateItem;