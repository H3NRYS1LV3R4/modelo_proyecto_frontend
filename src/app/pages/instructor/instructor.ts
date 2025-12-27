import { Component, OnInit, signal } from '@angular/core';
import { InstructorService } from '../../services/instructor-service';
import { ActivatedRoute, Router } from '@angular/router';
import { InstructorDto } from '../../dto/instructor-dto';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-instructor',
  imports: [FormsModule, CommonModule],
  templateUrl: './instructor.html',
  styles: ``,
})
export class Instructor implements OnInit {

  public title = signal<string>('');
  public instructor = signal<InstructorDto>(new InstructorDto());
  public type: string = '';

  constructor(
    private service: InstructorService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.type = sessionStorage.getItem('type') || '';

    if (this.type == 'V') {
      this.title.set('Ver Instructor');
    } else if (this.type == 'E') {
      this.title.set('Editar Instructor');
    } else {
      this.title.set('Nuevo Instructor');
    }

    const codigo: number = this.route.snapshot.params['codigo'];

    if (codigo) {
      this.service.getInstructor(codigo).subscribe({
        next: data => this.instructor.set(data),
        error: error => console.log('Problemas al obtener la información', error)
      });
    }
  }

  public save(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    if (this.type == 'N') {
      this.service.saveNewInstructor(this.instructor()).subscribe({
        next: () => this.back(),
        error: error => console.log('Problemas al crear', error)
      });
    } else {
      this.service.saveEditInstructor(this.instructor()).subscribe({
        next: () => this.back(),
        error: error => console.log('Problemas al crear', error)
      });
    }
  }

  public back(): void {
    this.router.navigate(['/listado-instructor']);
  }

}
