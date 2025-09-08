import Counter from "./ingredient/Counter";
import TodoList from "./ingredient/TodoList";
import ColorBox from "./ingredient/ColorBox";
import StudentList from "./ingredient/StudentList";
import Clock from "./ingredient/Clock";

function App() {
  return (
    <div style={{ padding: "20px" }}>
    <div style={{ fontSize: "22px", fontWeight: "bold" }}>
      Bài thực hành 01:
    </div>

      <p>
          - Mục tiêu: Làm quen với ReactJS, biết cách tạo Project với CRA (Create React App), 
          sử dụng component, props, state <br />
          - Thời gian làm bài từ: 13h15 đến 16h45, sinh viên tạo repo trên Github, đặt tên là TH01_MãSV, vd: TH01_B24DCCC014 <br />
          - Sinh viên push code lên github và add thầy vào repo (tài khoản github: 
          thanhpq@ptit.edu.vn)
      </p>

      <Counter />
      <br />
      <TodoList />
      <br />
      <ColorBox />
      <br />
      <StudentList />
      <br />
      <Clock />
    </div>
  );
}

export default App;
