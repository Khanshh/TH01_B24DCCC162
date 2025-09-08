import StudentCard from "./StudentCard";

function StudentList() {
  const students = [
    { name: "Nguyễn Văn A", age: 20, className: "DCCN01" },
    { name: "Trần Thị B", age: 21, className: "DCCN02" },
    { name: "Lê Văn C", age: 19, className: "DCCN03" },
  ];

  return (
    <div>
      <div>
        <b>Bài 4: Thẻ thông tin sinh viên: </b>
        Có component StudentCard nhận dữ liệu qua props: tên, tuổi, lớp. Hiển thị nhiều thẻ sinh viên từ một mảng dữ liệu (map). Có thể ẩn/hiện chi tiết của sinh viên khi bấm nút.      
      </div >
      <br />
      <div style={{ padding: "20px" }}>
        {students.map((s, index) => (
          <StudentCard
            key={index}
            name={s.name}
            age={s.age}
            className={s.className}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentList;
