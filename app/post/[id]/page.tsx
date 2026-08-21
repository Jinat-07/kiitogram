import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { revalidatePath } from 'next/cache'

export default async function SinglePostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const postId = resolvedParams.id
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // পোস্ট এবং কমেন্ট ফেচ করা
  const { data: post } = await supabase.from('posts').select('*, profiles(full_name)').eq('id', postId).single()
  const { data: comments } = await supabase.from('comments').select('*, profiles(full_name)').eq('post_id', postId).order('created_at', { ascending: true })

  // Server Action: কমেন্ট সাবমিট করা
  const addComment = async (formData: FormData) => {
    'use server'
    const text = formData.get('commentText') as string
    if (!text.trim()) return
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      await supabase.from('comments').insert({ post_id: postId, user_id: user.id, comment_text: text })
      revalidatePath(`/post/${postId}`)
    }
  }

  if (!post) return <div className="text-center mt-20">Post not found!</div>

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 pt-4">
      <div className="max-w-xl mx-auto px-4 space-y-4">
        
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-4"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Feed</Button>
        </Link>

        {/* Post Image & Caption */}
        <div className="bg-white dark:bg-zinc-900 border rounded-lg overflow-hidden">
          <div className="p-3 flex items-center gap-3 border-b">
            <Avatar className="h-8 w-8"><AvatarFallback>{post.profiles?.full_name?.[0]}</AvatarFallback></Avatar>
            <p className="text-sm font-semibold">{post.profiles?.full_name}</p>
          </div>
          <img src={post.image_url} alt="Post" className="w-full object-cover max-h-96" />
          <div className="p-4 text-sm border-b">
            <span className="font-semibold mr-2">{post.profiles?.full_name}</span>
            {post.caption}
          </div>

          {/* Comments List */}
          <div className="p-4 space-y-4 max-h-60 overflow-y-auto">
            {comments?.length === 0 && <p className="text-zinc-500 text-sm text-center">No comments yet. Start the conversation!</p>}
            {comments?.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar className="h-6 w-6"><AvatarFallback className="text-xs">{comment.profiles?.full_name?.[0]}</AvatarFallback></Avatar>
                <div className="text-sm">
                  <span className="font-semibold mr-2">{comment.profiles?.full_name}</span>
                  <span className="text-zinc-700 dark:text-zinc-300">{comment.comment_text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add Comment Form */}
          <form action={addComment} className="p-3 border-t flex gap-2">
            <Input name="commentText" placeholder="Add a comment..." required className="flex-1 border-none focus-visible:ring-0 shadow-none bg-zinc-100 dark:bg-zinc-800" />
            <Button type="submit" variant="ghost" className="text-blue-500 font-semibold hover:text-blue-600">Post</Button>
          </form>
        </div>
      </div>
    </div>
  )
}