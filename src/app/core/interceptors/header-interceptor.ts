// بسم الله الرحمن الرحيم
// اللهم يسر ولا تعسر

import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const platform_id = inject(PLATFORM_ID);

  if (isPlatformBrowser(platform_id)) {
    if (localStorage.getItem('')) {
      req = req.clone({
        setHeaders: {
          token: localStorage.getItem('')!,
        },
      });
    }
  }
  return next(req);
};
