const students = [
    {
      name: "Ahmed",
      age: 17,
      grade: "A",
      subject: "Math",
      teacher: "Mr. Khaled",
      isPresent: true,
      absences: 1,
      score: 92,
    },
    {
      name: "Mahmoud",
      age: 18,
      grade: "B",
      subject: "Physics",
      teacher: "Ms. Salma",
      isPresent: true,
      absences: 2,
      score: 85,
    },
    {
      name: "Sara",
      age: 17,
      grade: "A+",
      subject: "English",
      teacher: "Mr. Tamer",
      isPresent: false,
      absences: 0,
      score: 98,
    },
    {
      name: "Omar",
      age: 16,
      grade: "C",
      subject: "History",
      teacher: "Mrs. Dina",
      isPresent: false,
      absences: 4,
      score: 67,
    },
    {
      name: "Nour",
      age: 17,
      grade: "B+",
      subject: "Biology",
      teacher: "Mr. Yasser",
      isPresent: true,
      absences: 1,
      score: 89,
    },
    {
      name: "Youssef",
      age: 18,
      grade: "A-",
      subject: "Chemistry",
      teacher: "Ms. Fatma",
      isPresent: true,
      absences: 0,
      score: 91,
    },
    {
      name: "Hala",
      age: 16,
      grade: "C+",
      subject: "Geography",
      teacher: "Mr. Ahmed",
      isPresent: false,
      absences: 3,
      score: 72,
    },
  ];

  let index = 0;
let totalAbsentStudents = 0;
let totalExcellentStudents = 0;

// while لحساب الإحصائيات
while (index < students.length) {
  let Student = students[index];

  // إذا الطالب غائب
  if (Student.isPresent === false) {
    totalAbsentStudents++;
  }

  // إذا الطالب متفوق
  if (Student.score >= 90) {
    totalExcellentStudents++;
  }

  index++;
}
  document.write(`<div class="stats-buttons">
    <button class="btn absent-btn">عدد الغائبين: ${totalAbsentStudents}</button>
    <button class="btn excellent-btn">عدد المتفوقين: ${totalExcellentStudents}</button>
  </div>
  <h2 class="page-title">قائمة الطلاب 📝</h2>
      <div class="students-container">`);


   for(const student of students){ 
    let status = "";
    let cardClass = ""; 

    if (student.score >= 90 && student.isPresent) {
        status = "Excellent Student🏅";
        cardClass = "excellent";
      } else if (student.absences > 3 || student.score < 50) {
        status = "Needs Tracking ⚠️";
        cardClass = "weak";
      } else {
        status = "New Student🆕 ";
        cardClass = "normal";
      }

    
      document.write(`
        <div class="student-wrapper">
          <div class="student-card ${cardClass}">
            <h3>${student.name}</h3>
            <p><strong>العمر:</strong> ${student.age}</p>
            <p><strong>المادة:</strong> ${student.subject}</p>
            <p><strong>المعلم:</strong> ${student.teacher}</p>
            <p><strong>الحضور:</strong> ${student.isPresent ? "✔️ حاضر" : "❌ غائب"}</p>
            <p><strong>عدد الغيابات:</strong> ${student.absences}</p>
            <p><strong>النتيجة:</strong> ${student.score}</p>
            <p><strong>التقدير:</strong> ${student.grade}</p>
            <div class="status">${status}</div>
          </div>
      `);
    
    
           
      switch(student.grade){
        case "A":
          document.write(`<button class="grade-btn">🥇 ممتاز</button>`);
          break;
      
        case "A+":
          document.write(`<button class="grade-btn">🎉 ممتاز جدًا جدًا</button>`);
          break;
      
        case "A-":
          document.write(`<button class="grade-btn">🥈 جيد جدًا</button>`);
          break;
      
        case "B+":
          document.write(`<button class="grade-btn">👍 جيد</button>`);
          break;
      
        case "B":
          document.write(`<button class="grade-btn">🙂 مقبول</button>`);
          break;
      
        case "C+":
          document.write(`<button class="grade-btn">⚠️ تحت المتوسط</button>`);
          break;
      
        case "C":
          document.write(`<button class="grade-btn">❗ ضعيف</button>`);
          break;
      
        default:
          document.write(`<button class="grade-btn">📚 غير مصنف</button>`);
      }
   
   document.write(`</div>`);
}
    