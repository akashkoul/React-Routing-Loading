import EventItem from "../components/EventItem";
import { Await, redirect, useRouteLoaderData } from "react-router-dom";
import EventsList from "../components/EventsList";
import { Suspense } from "react";

export default function EventDetailPage() {
  const { event, events } = useRouteLoaderData("event-detail");
  return (
    <>
      <Suspense fallback={<p style={{textAlign:"center"}} >Loadding</p>}>
        <Await resolve={event}>
          {(loadedEvent) => <EventItem event={loadedEvent} />}
        </Await>
      </Suspense>

      <Suspense fallback={<p style={{textAlign:"center"}} >Loadding</p>}>
        <Await resolve={events}>
          {(loadedEvents) => <EventsList events={loadedEvents} />}
        </Await>
      </Suspense>
    </>
  );
}

export async function loader({ request, params }) {
  return {
    events: loadEvents(),
    event: await loadEvent(params.id),
  };
}

async function loadEvent(id) {
  const response = await fetch("http://localhost:8080/events/" + id);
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
    const resData = await response.json();
    return resData.event;
  }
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

export async function action({ params, request }) {
  const response = await fetch("http://localhost:8080/events/" + params.id, {
    method: request.method,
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
    return redirect("/events");
  }
}
