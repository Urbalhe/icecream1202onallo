import { IsBoolean, IsInt, IsOptional, IsPositive, IsString, Min, MinLength } from "class-validator";


export class CreateIceCreamDto {

@IsString({ message: "A név szöveg kell, hogy legyen" })
@MinLength(3, { message: "A név min. 3 karakter hosszú kell legyen" })
name: string;

@IsString({ message: "Az íz szöveg kell, hogy legyen" })
@MinLength(3, { message: "Az íz min. 3 karakter hosszú kell legyen" })
flavor: string;

@IsInt()
@Min(500)
@IsPositive()
price: number;

@IsInt()
@Min(10)
@IsPositive()
suly: number;

@IsOptional()
@IsBoolean()
lactoseFree?: boolean



}
