import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class ResetPasswordDto {
  @IsString()
  userId!: string;

  @IsString()
  token!: string;

  @IsNotEmpty()
  @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message:
      'Password is too weak: must have 1 upper case letter, 1 lower case letter, 1 number or special character',
  })
  @IsString()
  password!: string;
}
