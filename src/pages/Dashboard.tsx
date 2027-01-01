import landscape from "../assets/landscape.svg";

// A component is a function that describes part of the screen using JSX.
export function Dashboard() {
  return (
    <section className="m-auto pb-[8vh]">
      <img className="mx-auto mb-7 w-96" src={landscape} alt="" width="480" height="190" />
      <h1>Welcome to Second Brain</h1>
      <p>Choose a page from the sidebar to get started.</p>
    </section>
  );
}
