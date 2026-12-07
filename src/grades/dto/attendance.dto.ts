import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsEnum, IsInt, ValidateNested } from 'class-validator';

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
}

export class UpdateAttendanceDto {
  @IsEnum(AttendanceStatus)
  status: AttendanceStatus;
}

export class BulkAttendanceEntryDto {
  @Type(() => Number)
  @IsInt()
  lessonId: number;

  @IsEnum(AttendanceStatus)
  status: AttendanceStatus;
}

export class BulkAttendanceDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => BulkAttendanceEntryDto)
  attendances: BulkAttendanceEntryDto[];
}
