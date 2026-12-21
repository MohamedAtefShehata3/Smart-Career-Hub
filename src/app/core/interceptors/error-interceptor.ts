// بسم الله الرحمن الرحيم
// اللهم يسر ولا تعسر

import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-mat-toast';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);
  return next(req).pipe(
    catchError((err) => {
      toastr.error(err.error.message, '', { progressBar: true, closeButton: true });
      return throwError(() => err);
    }),
  );
};
