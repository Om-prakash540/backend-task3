import { Controller, Get, Post, Patch, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { IssuesService } from './issues.service';
import { CreateIssueDto } from './dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto';
import { AdminGuard } from '../common/guards/role.guard';


@Controller('issues')
export class IssuesController {
constructor(private service: IssuesService) {}


@Post()
create(@Body() dto: CreateIssueDto, @Req() req) {
return this.service.create(dto, req.user);
}
@Get()
findAll(@Req() req) {
return this.service.findAll(req.user);
}


@Get(':id')
findOne(@Param('id') id: string, @Req() req) {
return this.service.findOne(id, req.user);
}


@Patch(':id')
@UseGuards(AdminGuard)
update(@Param('id') id: string, @Body() dto: UpdateIssueDto, @Req() req) {
return this.service.update(id, dto, req.user);
}
@Delete(':id')
@UseGuards(AdminGuard)
remove(@Param('id') id: string, @Req() req) {
return this.service.remove(id, req.user);
}
}