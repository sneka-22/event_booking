import { Routes } from '@angular/router';
import { Events } from './events/events';
import { MyBookings } from './my-bookings/my-bookings';
import { Login } from './login/login';
import { loginGuard } from './auth/login-guard';
import { UserSignup } from './user-signup/user-signup';
import { ForgotPassword } from './forgot-password/forgot-password';
import { ChangePassword } from './change-password/change-password';
import { adminGuard } from './admin-guard';
import { EventCreateComponent } from './event-create-component/event-create-component';

export const routes: Routes = [
{    
    path:"events",component:Events

},
{    
    path:"my-booking",component:MyBookings

},
{    
    path:"login",component:Login,
    canActivate: [loginGuard]
},
{
    path:"signup",component:UserSignup
}
,
{
    path:"forgot-password",component:ForgotPassword
},
{
    path:"change-password",component:ChangePassword
},
{ path: 'create-event', component: EventCreateComponent, canActivate: [adminGuard] },

];
