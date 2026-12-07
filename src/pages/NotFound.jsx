import { Button, Eyebrow } from '../components/ui';
import { useMetadata } from '../hooks/useMetadata';
export default function NotFound() {
  useMetadata('Page not found');
  return (
    <section className="wrap not-found">
      <Eyebrow>404 / A little off the path</Eyebrow>
      <h1>
        Let’s find
        <br />
        <em>your way back.</em>
      </h1>
      <p>This page may have moved, or its story is still to come.</p>
      <Button to="/">Back to our community</Button>
    </section>
  );
}
