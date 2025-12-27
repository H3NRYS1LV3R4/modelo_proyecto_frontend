import { Component, OnInit, signal } from '@angular/core';
import { InstructorService } from '../../services/instructor-service';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { LpadPipe } from '../../pipes/lpad-pipe';
import { InstructorPageDto } from '../../dto/instructor-page-dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listado-instructor',
  imports: [DatePipe, UpperCasePipe, LpadPipe],
  templateUrl: './listado-instructor.html',
  styles: ``,
})
export class ListadoInstructor implements OnInit {

  public instructores = signal<InstructorPageDto>(new InstructorPageDto());

  constructor(private service: InstructorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadInstructores(1);
  }

  public ranges(x: number): number[] {
    let rango:number[] = [];

    for (let i = 1; i <= x; i++) {
      rango[i - 1] = i;
    }

    return rango;
  }

  public loadInstructores(pageNumber: number) {
    this.service.getInstructoresPageable(pageNumber).subscribe({
      next: instructores => {
        this.instructores.set(instructores);
        console.log(this.instructores());
      }, 
      error: error => console.log('Problemas al obtener los instructores', error),
      complete: () => console.log('Terminé')
    });
  }

  public openNewInstructor() {
    sessionStorage.setItem('type', 'N');
    this.router.navigate(['/instructor']);
  }

  public openViewInstructor(codigo: number) {
    sessionStorage.setItem('type', 'V');
    this.router.navigate(['/instructor', codigo]);
  }

  public openEditInstructor(codigo:number) {
    sessionStorage.setItem('type', 'E');
    this.router.navigate(['/instructor', codigo]);
  }

  public removeInstructor(codigo: number) {
    this.service.deleteInstructor(codigo).subscribe({
      next: () => this.loadInstructores(1),
      error: error => console.log('Problemas al eliminar', error)
    });
  }

}
