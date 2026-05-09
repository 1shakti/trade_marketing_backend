import { IsEthereumAddress, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class WalletParamDto {
  @ApiProperty({
    description: 'Ethereum-style wallet address (42 chars, starts with 0x)',
    example: '0x31ca8395cf837de08b24da3f660e77761dfb974b',
  })
  @IsNotEmpty()
  @IsEthereumAddress()
  wallet: string;
}
