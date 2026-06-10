import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  user; 

  constructor(
    private authService: AuthService
  ) {

    this.user = toSignal( // Convert the currentUser$ Observable to a signal
      this.authService.currentUser$
    );

  }
}



// <!-- without signals -->

// import { Component } from '@angular/core';
// import { AuthService } from '../../services/auth.service';
// import { Observable } from 'rxjs';
// import { User } from '../../models/user.model';
// import { AsyncPipe } from '@angular/common';
// import {RouterLink} from "@angular/router";

// @Component({
//   selector: 'app-dashboard',
//   imports: [AsyncPipe, RouterLink],
//   templateUrl: './dashboard.html',
//   styleUrl: './dashboard.css',
// })
// export class DashboardComponent {
//   user$: Observable<User | null>;
//   //holds the current user state 

//   constructor(private authService: AuthService) {
//   this.user$ = this.authService.currentUser$;

//   this.user$.subscribe(user => {
//     console.log('Dashboard User:', user);
//   });
// }

// }
