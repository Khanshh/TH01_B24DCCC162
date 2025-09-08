import { useState } from "react";

function StudentCard({ name, age, className }) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h3>{name}</h3>
      <button onClick={() => setShowDetail(!showDetail)}>
        {showDetail ? "Ẩn chi tiết" : "Xem chi tiết"}
      </button>

      {showDetail && (
        <div style={{ marginTop: "10px" }}>
          <p>Tuổi: {age}-Lớp: {className}</p>
        </div>
      )}
    </div>
  );
}

export default StudentCard;
