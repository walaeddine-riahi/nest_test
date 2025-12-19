import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Put,
  Param,
  Delete,
  UsePipes,
  ValidationPipe,
  UseInterceptors,
} from '@nestjs/common';
import { VoitureService } from './voiture.service';
import { CreateVoitureDto } from './dto/create-voiture.dto';
import { UpdateVoitureDto } from './dto/update-voiture.dto';
import { PrixValidationPipe } from './pipes/prix-validation.pipe';
import { PrixDtInterceptor } from './interceptors/prix-dt.interceptor';

@Controller('voitures')
@UseInterceptors(PrixDtInterceptor)
export class VoitureController {
  constructor(private readonly voitureService: VoitureService) {}

  @Post()
  @UsePipes(new ValidationPipe({ transform: true }))
  create(@Body(PrixValidationPipe) createVoitureDto: CreateVoitureDto) {
    return this.voitureService.create(createVoitureDto);
  }

  @Get()
  findAll() {
    return this.voitureService.findAll();
  }

  @Get('somme-par-marque')
  getSommeParMarque() {
    return this.voitureService.getSommeParMarque();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.voitureService.findOne(id);
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe({ transform: true }))
  updatePartial(
    @Param('id') id: string,
    @Body(PrixValidationPipe) updateVoitureDto: UpdateVoitureDto,
  ) {
    return this.voitureService.update(id, updateVoitureDto);
  }

  @Put(':id')
  @UsePipes(new ValidationPipe({ transform: true }))
  updateFull(
    @Param('id') id: string,
    @Body(PrixValidationPipe) updateVoitureDto: UpdateVoitureDto,
  ) {
    return this.voitureService.update(id, updateVoitureDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.voitureService.remove(id);
  }
}
