import ErrorPage from './ErrorPage';
export default function Unauthorized() {
  return (
    <ErrorPage
      errorCode="401"
      errorTitle="Unauthorized"
      errorDescription="You do not have access to this page."
      backLocation="/"
      backLocationTitle="Go to Home"
    />
  );
}
