const listOwnerProto = {
  addToList(prop, item) {
    if (!this[prop].includes(item)) {
      this[prop].push(item);
    }
  }
};

function Course(title) {
  this.title = title;
  this.students = [];
}
Course.prototype = Object.create(listOwnerProto);
Course.prototype.constructor = Course;
Course.prototype.addStudent = function (student) {
  this.addToList("students", student.name);
};

function Teacher(name) {
  this.name = name;
  this.courses = [];
}
Teacher.prototype = Object.create(listOwnerProto);
Teacher.prototype.constructor = Teacher;
Teacher.prototype.addCourse = function (course) {
  this.addToList("courses", course.title);
};

function Student(name) {
  this.name = name;
  this.courses = [];
}
Student.prototype = Object.create(listOwnerProto);
Student.prototype.constructor = Student;
Student.prototype.enroll = function (course) {
  this.addToList("courses", course.title);
  course.addStudent(this);
};
Student.prototype.showCourses = function () {
  console.log(`${this.name} — курси: ${this.courses.join(", ") || "немає"}`);
};

const jsCourse = new Course("JavaScript");
const netCourse = new Course("Мережі");

const teacher = new Teacher("Микола Чиженьков");
teacher.addCourse(jsCourse);
teacher.addCourse(netCourse);

const student1 = new Student("Алла");
const student2 = new Student("Вадим");

student1.enroll(jsCourse);
student1.enroll(netCourse);
student2.enroll(jsCourse);

student1.showCourses();
student2.showCourses();
console.log("Студенти курсу JS:", jsCourse.students);
console.log("Курси викладача:", teacher.courses);


