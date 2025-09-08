import { useState, useEffect } from "react";
import ClockDisplay from "./ClockDisplay";

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer); // cleanup khi unmount
  }, []);

  return (
    <div>
      <div>
        <b>Bài 5: Đồng hồ:</b>
        Tạo component hiển thị giờ hiện tại. Cập nhật mỗi giây (dùng setInterval). Tách phần hiển thị thời gian thành component con.
      </div >
      <div style={{ padding: "20px" }}>
        <ClockDisplay time={time} />
      </div>
    </div>
  );
}

export default Clock;
