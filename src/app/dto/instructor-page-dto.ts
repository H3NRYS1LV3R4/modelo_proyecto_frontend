import { InstructorDto } from "./instructor-dto";
import { PageDto } from "./page-dto";

export class InstructorPageDto {

    public content: InstructorDto[] = [];
    public page!: PageDto;

}