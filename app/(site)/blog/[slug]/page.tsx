import { permanentRedirect } from 'next/navigation';

// Legacy URLs must use the same approved article lookup as /blogs.
export default function LegacyBlog({ params }: { params: { slug: string } }) {
    permanentRedirect('/blogs/' + encodeURIComponent(params.slug) + '/');
}
