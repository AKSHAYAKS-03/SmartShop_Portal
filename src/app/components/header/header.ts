
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {

  user = signal<any>(null);

  constructor(
    private authService: AuthService,
    private router: Router
  ) {

    this.authService.currentUser$ //without using toSignal, we can directly subscribe to the Observable and update the signal value
      .subscribe(user => {
        this.user.set(user);

      });
  }

  logout() {

    this.authService.logout();

    this.router.navigate(['/login']);
  }
}


// <!-- without signals -->


// import { Component } from '@angular/core';
// import { AsyncPipe } from '@angular/common';
// import { Router } from '@angular/router';
// import { Observable } from 'rxjs';

// import { AuthService } from '../../services/auth.service';
// import { User } from '../../models/user.model';

// @Component({
//   selector: 'app-header',
//   imports: [AsyncPipe],
//   templateUrl: './header.html',
//   styleUrl: './header.css'
// })
// export class HeaderComponent {

//   user$: Observable<User | null>;

//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) {
//     this.user$ = this.authService.currentUser$; //Listen to current logged in user
//   }

//   logout() {

//     this.authService.logout();

//     this.router.navigate(['/login']);
//   }
// }