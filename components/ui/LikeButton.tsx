'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { createClient } from '@/utils/supabase/clients'

export function LikeButton({ 
  postId, 
  initialLikes, 
  isLikedInitially, 
  userId 
}: { 
  postId: string, 
  initialLikes: number, 
  isLikedInitially: boolean, 
  userId: string 
}) {
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(isLikedInitially)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleLike = async () => {
    if (loading) return
    setLoading(true)

    // UI সাথে সাথে আপডেট করা (Optimistic Update)
    if (isLiked) {
      setLikes((prev) => prev - 1)
      setIsLiked(false)
      // ডাটাবেস থেকে ডিলিট করা
      await supabase.from('likes').delete().match({ post_id: postId, user_id: userId })
    } else {
      setLikes((prev) => prev + 1)
      setIsLiked(true)
      // ডাটাবেসে লাইক যোগ করা
      await supabase.from('likes').insert({ post_id: postId, user_id: userId })
    }
    
    setLoading(false)
  }

  return (
    <div className="flex items-center gap-1 cursor-pointer" onClick={handleLike}>
      <Heart className={`h-6 w-6 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'hover:text-zinc-500'}`} />
      {likes > 0 && <span className="text-sm font-semibold">{likes}</span>}
    </div>
  )
}