import { Component } from '@angular/core';


interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
  isTopper: boolean;
}

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent {

  gradeFilterText: string = '';

  highlightColor: string = 'lightgreen';

  // 🔽 Existing student data
  students: Student[] = [
    { id: 1, name: 'Vyshnav', age: 22, grade: 'A', isTopper: true },
    { id: 2, name: 'Anita', age: 21, grade: 'B', isTopper: false },
    { id: 3, name: 'Ramesh', age: 23, grade: 'A+', isTopper: true }
  ];

  // 🔽 Form fields
  newStudentName: string = '';
  newStudentAge: number = 0;
  newStudentGrade: string = '';

  // 🔽 NEW: Variables for Pipes
  today: Date = new Date();        // for date pipe
  fees: number = 15000;            // for currency pipe
  attendance: number = 0.85;       // for percent pipe

  // 🔽 Add student function
  addStudent(form: any) {
    if (form.valid) {
      const newId = this.students.length + 1;

      this.students.push({
        id: newId,
        name: this.newStudentName,
        age: this.newStudentAge,
        grade: this.newStudentGrade,
        isTopper: this.newStudentGrade.toUpperCase() === 'A'
      });

      // Reset form
      form.reset();
    }
  }
}