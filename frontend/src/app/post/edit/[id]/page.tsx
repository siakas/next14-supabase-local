import EditPost from "@/components/feature/EditPost"
import { fetchPostById } from "@/lib/postHandlers"

const PostEditPage = async ({
  params,
}: {
  params: Promise<{ id: number }>
}) => {
  const post = await fetchPostById((await params).id)

  return <EditPost post={post} />
}

export default PostEditPage
