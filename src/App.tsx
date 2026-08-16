import image1 from "./assets/image1.jpg";
import { Card } from "./components/atoms/Card";

function App() {
  return (
    <div className="flex min-h-screen justify-center bg-gray-50 px-6 py-12">
      <Card className="max-w-sm">
        <Card.Image src={image1} alt="Decorative hero artwork" />

        <Card.Header title="Card title" headingLevel="h2" />

        <Card.Body>
          <p>
            The image bleeds flush to the card&apos;s edges, with its corners
            rounded to match instead of poking past them.
          </p>
        </Card.Body>

        <Card.Footer>Footer content</Card.Footer>
      </Card>
    </div>
  );
}

export default App;
