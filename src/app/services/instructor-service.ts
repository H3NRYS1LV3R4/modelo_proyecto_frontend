import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { InstructorDto } from '../dto/instructor-dto';
import { map, Observable } from 'rxjs';
import { InstructorPageDto } from '../dto/instructor-page-dto';

@Injectable({
  providedIn: 'root',
})
export class InstructorService {
  
  private readonly baseUrl: string = 'http://localhost:9080/api/v1/instructor';

  constructor(private http: HttpClient) {}

  getInstructores(): Observable<InstructorDto[]> {
    return this.http.get<InstructorDto[]>(this.baseUrl);
  }

  getInstructoresPageable(pageNumber: number): Observable<InstructorPageDto> {
    return this.http.get<InstructorPageDto>(`${this.baseUrl}/page?page=${pageNumber - 1}&size=10`);
  }

  getInstructor(codigo: number): Observable<InstructorDto> {
    return this.http.get<InstructorDto>(`${this.baseUrl}/${codigo}`);
  }

  saveNewInstructor(dto: InstructorDto): Observable<InstructorDto> {
    return this.http.post<InstructorDto>(this.baseUrl, dto);
  }

  saveEditInstructor(dto: InstructorDto): Observable<InstructorDto> {
    return this.http.put<InstructorDto>(`${this.baseUrl}/${dto.codigo}`, dto);
  }

  deleteInstructor(codigo: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${codigo}`);
  }

}
