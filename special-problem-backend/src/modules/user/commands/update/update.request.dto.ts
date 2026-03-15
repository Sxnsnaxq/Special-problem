import { PartialType } from '@nestjs/swagger';
import { CreateUserRequestDto } from '../create/create.request.dto';

export class UpdateUserRequestDto extends PartialType(CreateUserRequestDto) {}
