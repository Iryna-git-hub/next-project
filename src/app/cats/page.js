import './page.module.css'

export default function cats() {
  return (
    <>
      <h1>Cats page</h1>
      <div>
        <img className="border" src="https://placecats.com/300/200"/>
        <img src="https://placecats.com/300/200"/>
        <img src="https://placecats.com/300/200"/>
        <img src="https://placecats.com/300/200"/>
      </div>
    </>
  );
}
