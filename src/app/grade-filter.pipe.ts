import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'gradeFilter'
})
export class GradeFilterPipe implements PipeTransform {

  transform(students: any[], grade: string): any[] {

    if (!students || !grade) {
      return students; // show all if no filter
    }

    return students.filter(student =>
      student.grade.toLowerCase().includes(grade.toLowerCase())
    );
  }

 

}





