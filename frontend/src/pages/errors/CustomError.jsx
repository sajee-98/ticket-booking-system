import ErrorPage from './ErrorPage';
export default function CustomError() {
  return (
    <ErrorPage
      errorCode="403"
      errorTitle="Forbidden"
      errorDescription="You are not allowed to view this resource."
      backLocation="/dashboard"
      backLocationTitle="Back to Dashboard"
    />
  );
}
