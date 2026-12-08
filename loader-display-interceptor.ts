export const loaderDisplayInterceptor: HttpInterceptorFn = (request, next) => {
  const store = inject(Store);
  store.dispatch(setLoading(true));

  return next(request).pipe(
    tap((response: HttpEvent<unknown>) => {
      if (response.type === HttpEventType.Response) {
        store.dispatch(setLoading(false));
      }
    }),
  );
};
