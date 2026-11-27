import PageContent from "../components/PageContent";
import { useRouteError } from "react-router-dom";

export default function Error() {
  const error = useRouteError();
  let title = "Error";
  let message = "Something Error";

  if (error.status === 500) {
    let data = error.data;
    message = data.message;
  }

  if (error.status === 404) {
    title = "Not found !!";
    message = "Not found !!";
  }

  return <PageContent title={title}>{message}</PageContent>;
}
