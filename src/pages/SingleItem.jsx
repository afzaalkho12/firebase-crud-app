import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../Firebase/FirebaseConfig";

function SingleItem() {

  const { id } = useParams();

  const [item, setItem] = useState(null);

  useEffect(() => {

    const fetchItem = async () => {

      const docRef = doc(db, "items", id);

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setItem(docSnap.data());
      }
    };

    fetchItem();

  }, [id]);

  return (
    <div style={{ padding: "20px" }}>

      <h2>Single Item</h2>

      {
        item && (
          <>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </>
        )
      }

    </div>
  );
}

export default SingleItem;