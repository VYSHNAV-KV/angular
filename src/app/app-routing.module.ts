import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentListComponent } from './student-list/student-list.component';
import { GuardianComponent } from './guardian/guardian.component';

const routes: Routes = [
  { path: '', component: StudentListComponent },
  { path: 'guardian', component: GuardianComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }