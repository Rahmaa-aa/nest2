import { Controller, Get,Query,Param,Post,Body } from '@nestjs/common';

@Controller('users')
export class UsersController {
   private users = [
{ id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
{ id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
{ id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
{ id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
]
//the get is for http://localhost:3000/users?status=active becaus its @query param so we write it like that 
@Get()
  getAllUsers(@Query('status') status: string) {
     if (status) {
      return this.users.filter(user=>user.status===status);
      //the equals for the first 2 compare the values and 3 they compare the id k idont understand it  
    }
    return this.users;
  }
  @Get("/:id")
  getUsersById(@Param("id") id:string) {
      return this.users.find(user=>user.id===Number(id));
    }
   
  @Post("/add")
  createUser(@Body()data:any) {
    const newUser = {
      id: this.generateNewId(), // ID généré automatiquement
      username: data.username,
      email: data.email,
      status: data.status || 'active', // 'active' default
    };

    // its add the new user to the table 
    this.users.push(newUser);
    
    return newUser;
}
private generateNewId(): number {
  return this.users.length + 1;
}
}
