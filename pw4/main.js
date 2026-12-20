// Спільний прототип для об'єктів предметної області
const baseEntity = {
  addUniqueItem(list, item) {
    if (!list.includes(item)) {
      list.push(item);
    }
  },
  formatList(items) {
    return items.length ? items.join(", ") : "порожньо";
  }
};

// 1. Course
function Course(title) {
  this.title = title;
  this.students = [];
  this.teacher = null;
}

Course.prototype = Object.create(baseEntity);
Course.prototype.constructor = Course;

Course.prototype.addStudent = function (student) {
  this.addUniqueItem(this.students, student);
  if (student && typeof student.enrollCourse === "function") {
    student.addUniqueItem(student.courses, this);
  }
};

Course.prototype.getStudentsNames = function () {
  return this.students.map((s) => s.name);
};

// 2. Teacher
function Teacher(name) {
  this.name = name;
  this.courses = [];
}

Teacher.prototype = Object.create(baseEntity);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function (course) {
  this.addUniqueItem(this.courses, course);
  course.teacher = this;
};

Teacher.prototype.showCourses = function () {
  const titles = this.courses.map((c) => c.title);
  console.log(`Викладач ${this.name} веде курси: ${this.formatList(titles)}`);
};

// 3. Student
function Student(name) {
  this.name = name;
  this.courses = [];
}

Student.prototype = Object.create(baseEntity);
Student.prototype.constructor = Student;

Student.prototype.enrollCourse = function (course) {
  this.addUniqueItem(this.courses, course);
  course.addUniqueItem(course.students, this);
};

Student.prototype.showCourses = function () {
  const titles = this.courses.map((c) => c.title);
  console.log(`Студент ${this.name} записаний на курси: ${this.formatList(titles)}`);
  return titles;
};

// --- Тестові об'єкти та демонстрація ---
const jsCourse = new Course("JavaScript Basics");
const netCourse = new Course("Мережеві технології");

const teacher = new Teacher("Ігор Коваленко");
teacher.addCourse(jsCourse);
teacher.addCourse(netCourse);

const student1 = new Student("Олена");
const student2 = new Student("Максим");

jsCourse.addStudent(student1);
jsCourse.addStudent(student1); // дублікат не додасться
student2.enrollCourse(jsCourse);
student2.enrollCourse(netCourse);

teacher.showCourses();
student1.showCourses();
student2.showCourses();

console.log("Студенти на JavaScript Basics:", jsCourse.getStudentsNames());
console.log("Перевірка прототипу:", Object.getPrototypeOf(Student.prototype) === baseEntity);