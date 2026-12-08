export const responseUnwrapInterceptor: HttpInterceptorFn = (request, next) => {
    
  return next(request).pipe(
    map((response: HttpEvent<unknown>) => {
      if (response.type === HttpEventType.Response) {
        // check success (code) response

        const transformedResponse: HttpResponse<unknown> = response.clone({ body: response.body });

        return transformedResponse;
      }

      return response;
    }),
  );
};
