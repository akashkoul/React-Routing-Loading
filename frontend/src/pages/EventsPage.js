import { useLoaderData, Await } from "react-router-dom";
import EventsList from "../components/EventsList";
import { Suspense } from "react";

function EventsPage() {
  const { events } = useLoaderData();
  // if (data.isError) {
  //   return <p>{data.message}</p>;
  // }
  return (
    <Suspense fallback={<p style={{textAlign:"center"}} >Loadding</p>}>
      <Await resolve={events}>
        {(loadedEvents) => <EventsList events={loadedEvents} />}
      </Await>
    </Suspense>
  );
}

export default EventsPage;

export function loader() {
  return {
    events: loadEvents(),
  };
}

async function loadEvents() {
  const response = await fetch("http://localhost:8080/events");
  if (!response.ok) {
    throw new Response(
      JSON.stringify({
        message: "failed",
      }),
      { status: 500 },
    );
  } else {
    const resData = await response.json();
    return resData.events;
  }
}