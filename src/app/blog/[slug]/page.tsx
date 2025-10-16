import { client } from "../../../../tina/__generated__/client";
import PostClient from "./post-client";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  const postResponse = await client.queries.post({
    relativePath: `${slug}.md`,
  });

  return (
    <PostClient
      query={postResponse.query}
      variables={postResponse.variables}
      data={postResponse.data}
    />
  );
}
