import { useState } from "react";

function ColorBox() {
  const [color, setColor] = useState("white");

  return (
    <div>
      <div>
        <b>Bài 3: Ứng dụng đổi màu nền: </b>
         Có danh sách màu (red, green, blue, yellow). Khi bấm nút đổi màu đổi màu nền của box. Box là component con, nhận màu từ props.      
      </div >
      <div style={{ padding: "20px"}}>
        <button style={{ margin: "5px" }} onClick={() => setColor("red")}>red</button>
        <button style={{ margin: "5px" }} onClick={() => setColor("green")}>green</button>
        <button style={{ margin: "5px" }} onClick={() => setColor("blue")}>blue</button>
        <button style={{ margin: "5px" }} onClick={() => setColor("yellow")}>yellow</button>
      <div
        style={{
          width: "200px",
          height: "200px",
          margin: "10px 0",
          backgroundColor: color,
          border: "1px solid white",
        }}
        ></div>
      </div>
    </div>
  );
}

export default ColorBox;
