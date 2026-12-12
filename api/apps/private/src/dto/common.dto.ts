import { ApiProperty } from '@nestjs/swagger';

export class MessageResponse {
  @ApiProperty({ type: [String] })
  messages!: string[];
}
