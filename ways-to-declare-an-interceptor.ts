// 1)
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  // code to transform request (if needed)

  return next(request);
};


// 2)
// type HttpInterceptorFn
export function authInterceptor(
  request: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  // code to transform request (if needed)

  return next(request);
}



// 1st example: object type HttpInterceptorFn initialized with anonymous function (arrow function technique)
// 2nd example: function with explicit types for parameters and return
// *"next" parameter represents a callback
