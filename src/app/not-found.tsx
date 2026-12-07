import Link from 'next/link';
import { PageHead } from '../components/shared';

export default function NotFound() {
  return (
    <PageHead title="This page does not exist">
      The address may be mistyped. <Link href="/">Go to the home page</Link> to see every update.
    </PageHead>
  );
}
