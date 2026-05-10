import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../Firebase/FirebaseConfig";

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  // State management
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true); // Added loading state
  const [isUpdating, setIsUpdating] = useState(false); // Added button disabled state

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const docRef = doc(db, "items", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setTitle(data.title);
          setDescription(data.description);
        } else {
          alert("Item not found!");
          navigate("/view-items"); // Send them back if the ID is junk
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsUpdating(true); // Disable button to prevent double-clicks

    try {
      const docRef = doc(db, "items", id);
      await updateDoc(docRef, {
        title,
        description,
        updatedAt: new Date() // Good practice to track updates
      });

      alert("Item Updated Successfully ✨");
      navigate("/view-items"); // Make sure this path matches your "View Items" route
    } catch (error) {
      console.error("Error updating document:", error);
      alert("Failed to update item.");
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) return <div style={{ padding: "20px" }}>Gathering data...</div>;

  return (
    <div style={containerStyle}>
      <h2 style={{ color: "#333" }}>Edit Item</h2>

      <form onSubmit={handleUpdate} style={formStyle}>
        <label>Title</label>
        <input
          style={inputStyle}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          style={{ ...inputStyle, minHeight: "100px" }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <div style={{ display: "flex", gap: "10px" }}>
          <button 
            type="submit" 
            disabled={isUpdating}
            style={isUpdating ? disabledButtonStyle : activeButtonStyle}
          >
            {isUpdating ? "Saving..." : "Update Item"}
          </button>
          
          <button 
            type="button" 
            onClick={() => navigate(-1)} // Quick way to go back
            style={cancelButtonStyle}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

// Simple styles for a cleaner look
const containerStyle = { padding: "20px", maxWidth: "500px", margin: "0 auto" };
const formStyle = { display: "flex", flexDirection: "column", gap: "10px" };
const inputStyle = { padding: "10px", borderRadius: "4px", border: "1px solid #ccc" };
const activeButtonStyle = { padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer", borderRadius: "4px" };
const disabledButtonStyle = { ...activeButtonStyle, backgroundColor: "#aaa", cursor: "not-allowed" };
const cancelButtonStyle = { padding: "10px", backgroundColor: "#f8f9fa", border: "1px solid #ccc", cursor: "pointer", borderRadius: "4px" };

export default EditItem;