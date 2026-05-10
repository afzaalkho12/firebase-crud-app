import { useState, useEffect } from "react";
// 1. Add deleteDoc and doc to your imports
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore";
import { db } from "../Firebase/FirebaseConfig";
import { useNavigate } from "react-router-dom"; 

function ViewItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); 

  useEffect(() => {
    const q = query(collection(db, "items"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const itemsArray = [];
      querySnapshot.forEach((doc) => {
        itemsArray.push({ ...doc.data(), id: doc.id });
      });
      setItems(itemsArray);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 2. Add the delete function
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this item?");
    if (confirmDelete) {
      try {
        const itemDoc = doc(db, "items", id);
        await deleteDoc(itemDoc);
        alert("Item deleted successfully!");
      } catch (error) {
        console.error("Error deleting document: ", error);
        alert("Failed to delete item.");
      }
    }
  };

  if (loading) return <p>Loading items...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Stored Items</h2>
      {items.length === 0 ? (
        <p>No items found in database.</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {items.map((item) => (
            <div key={item.id} style={cardStyle}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                {/* Edit Button */}
                <button 
                  onClick={() => navigate(`/edit/${item.id}`)}
                  style={editButtonStyle}
                >
                  Edit
                </button>

                {/* Delete Button */}
                <button 
                  onClick={() => handleDelete(item.id)}
                  style={deleteButtonStyle}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Basic Styles
const cardStyle = { 
  border: '1px solid #ddd', 
  padding: '15px', 
  borderRadius: '8px', 
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)' 
};

const editButtonStyle = {
  padding: "8px 16px",
  backgroundColor: "#ffc107",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontWeight: "bold"
};

const deleteButtonStyle = {
  padding: "8px 16px",
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default ViewItems;