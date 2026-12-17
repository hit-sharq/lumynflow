'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { PageHeader } from '@/components/shared/page-header'
import { useIsAdmin } from '@/components/shared/use-is-admin'
import { redirect } from 'next/navigation'

type Post = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  coverImage: string | null
  published: boolean
}

export default function EditBlogPostPage({ params }: { params: { id: string } }) {
  const isAdmin = useIsAdmin()
  const [post, setPost] = useState<Post | null>(null)
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [content, setContent] = useState('')
  const [coverImage, setCoverImage] = useState('')
  const [published, setPublished] = useState(false)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  useEffect(() => {
    if (!isAdmin) redirect('/dashboard')
  }, [isAdmin])

  useEffect(() => {
    fetch(`/api/posts/${params.id}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Post) => {
        setPost(data)
        setTitle(data.title)
        setSlug(data.slug)
        setExcerpt(data.excerpt ?? '')
        setContent(data.content ?? '')
        setCoverImage(data.coverImage ?? '')
        setPublished(data.published)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [params.id])

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !slug || !post) return
    setStatus('saving')
    const res = await fetch(`/api/posts/${post.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, slug, excerpt, content, coverImage, published }),
    })
    if (res.ok) {
      setStatus('saved')
      setTimeout(() => setStatus('idle'), 2000)
    } else {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  if (loading || !post) {
    return (
      <div className="mx-auto flex w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-muted-foreground">Loading…</p>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <Link href="/admin/blog">
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <ArrowLeft className="size-4" /> Back to blog
        </Button>
      </Link>

      <PageHeader eyebrow="Admin" title="Edit post" description={post.title} />

      <form onSubmit={save} className="space-y-6">
        <Card elevated>
          <CardHeader>
            <CardTitle>Post details</CardTitle>
            <CardDescription>Update the title, slug and excerpt.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="slug">Slug</Label>
                <Input id="slug" value={slug} onChange={(e) => setSlug(e.target.value)} required />
                <p className="text-xs text-muted-foreground">
                  Used in the URL: /blog/{slug}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="excerpt">Excerpt</Label>
              <Textarea
                id="excerpt"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="h-24"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="coverImage">Cover image URL (optional)</Label>
              <Input
                id="coverImage"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                id="published"
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              <Label htmlFor="published">Publish immediately</Label>
              <span className="ml-auto text-sm text-muted-foreground">
                {published ? 'Public' : 'Draft'}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card elevated>
          <CardHeader>
            <CardTitle>Content</CardTitle>
            <CardDescription>Write the post body using HTML.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              <Label htmlFor="content">Body</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="h-64 font-mono text-sm"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={status === 'saving' || !title || !slug}>
            <Check aria-hidden className="size-4 mr-2" />
            {status === 'saving' ? 'Saving…' : 'Save changes'}
          </Button>
          {status === 'saved' && <span className="ml-3 text-sm font-medium text-success-foreground">Saved.</span>}
          {status === 'error' && <span className="ml-3 text-sm font-medium text-destructive">Failed to save.</span>}
        </div>
      </form>
    </div>
  )
}
