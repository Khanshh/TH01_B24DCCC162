import { useState } from "react";
import Display from "./Display";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
    <div>
      <b>Bài 1: Ứng dụng Đếm số: </b>
      Tạo 1 component hiển thị số (state). Có 2 nút: + để tăng số, - để giảm số. 
      Số hiện tại được truyền xuống 1 component con qua props để hiển thị.
    </div >
    <div style={{ padding: "20px" }}>
      <Display value={count} />
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
    </div>
  );
}

export default Counter;
