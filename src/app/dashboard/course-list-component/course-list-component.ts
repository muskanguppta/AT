import { Component, Input } from '@angular/core';
import { Course } from '../../models/course';
import { CommonModule } from '@angular/common';
import { CourseCardComponent } from '../course-card-component/course-card-component';

@Component({
  selector: 'app-course-list',
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './course-list-component.html',
  styleUrls: ['./course-list-component.scss']
})
export class CourseListComponent {
  @Input() title: string = '';
  @Input() courses: Course[] = [];
}
