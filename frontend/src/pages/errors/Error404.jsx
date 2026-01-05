import ErrorPage from './ErrorPage';
export default function Error404() {
  return (
    <ErrorPage
      errorCode="404"
      errorTitle="Page Not Found"
      errorDescription="Sorry, the page you are looking for does not exist."
    />
  );
}
