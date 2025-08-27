import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../course-service';
import { Course } from '../../models/course';
import { CourseListComponent } from '../course-list-component/course-list-component';
import { Header } from '../../header/header';

@Component({
  selector: 'app-main-dash',
  imports: [CourseListComponent, Header],
  templateUrl: './main-dash.html',
  styleUrl: './main-dash.scss'
})
export class MainDash implements OnInit {
  lastViewedCourses: Course[] = [];
  newlyLaunchedCourses: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe({
      next: (courses) => {
        this.lastViewedCourses = courses.slice(0, 5);
        this.newlyLaunchedCourses = courses.slice(5, 10);
      },
      error: (err) => console.error('Error fetching courses', err)
    });
  }
}
