import EventItem from "../components/EventItem";
import { redirect, useRouteLoaderData } from "react-router-dom";

export default function EventDetailPage() {
  const data = useRouteLoaderData("event-detail");
  return (
    <>
      <EventItem event={data.event} />
    </>
  );
}

export async function loader({ request, params }) {
  const response = await fetch("http://localhost:8080/events/" + params.id);
  if (!response.ok) {
    throw new Response(
      JSON.stringify({
        message: "failed",
      }),
      { status: 500 },
    );
    // throw {message: 'failed'}
    // return { isError: true, message: 'failed' }
  } else {
    return response;
  }
}

export async function action({params, request}) {
  const response = await fetch("http://localhost:8080/events/" + params.id,{
    method: request.method
  });
  if (!response.ok) {
    throw new Response(
      JSON.stringify({
        message: "failed",
      }),
      { status: 500 },
    );
    // throw {message: 'failed'}
    // return { isError: true, message: 'failed' }
  } else {
    return redirect('/events');
  }
}
