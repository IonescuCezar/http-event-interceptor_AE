export const authorizationInterceptorFn: HttpInterceptorFn = (request, next) => {
  const authorizationService = inject(AuthorizationService);
  const token = authorizationService.getToken();

  if (token) {
    const transformedRequest = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });

    return next(transformedRequest);
  }

  return next(request);
};
