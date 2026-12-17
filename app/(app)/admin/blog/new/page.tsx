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

export default function NewBlogPostPage() {
  const isAdmin = useIsAdmin()
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [content, setContent] = useState('')
  const [coverImage, setCoverImage] = useState('')
  const [published, setPublished] = useState(false)
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  useEffect(() => {
    if (!isAdmin) redirect('/dashboard')
  }, [isAdmin])

  const generateSlug = () => {
    setSlug(title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''))
  }

  const create = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !slug) return
    setStatus('saving')
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, slug, excerpt, content, coverImage, published }),
    })
    if (res.ok) {
      setStatus('saved')
      setTimeout(() => {
        window.location.href = '/admin/blog'
      }, 1000)
    } else {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <Link href="/admin/blog">
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <ArrowLeft className="size-4" /> Back to blog
        </Button>
      </Link>

      <PageHeader eyebrow="Admin" title="New post" description="Write a blog post for the Lumyn Flow blog." />

      <form onSubmit={create} className="space-y-6">
        <Card elevated>
          <CardHeader>
            <CardTitle>Post details</CardTitle>
            <CardDescription>Set the title, slug and excerpt for your post.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value)
                    if (!slug) generateSlug()
                  }}
                  placeholder="e.g. How to automate your expense approvals"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. automate-expense-approvals"
                  required
                />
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
                placeholder="A short summary shown on the blog listing page."
                className="h-24"
              />
              <p className="text-xs text-muted-foreground">
                Shown on the blog listing and in search results.
              </p>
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
                {published ? 'Public' : 'Draft — visible to admins only'}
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
                placeholder="Write your post content here…"
                className="h-64 font-mono text-sm"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={status === 'saving' || !title || !slug}>
            <Check aria-hidden className="size-4 mr-2" />
            {status === 'saving' ? 'Publishing…' : 'Create post'}
          </Button>
          {status === 'saved' && <span className="ml-3 text-sm font-medium text-success-foreground">Created.</span>}
          {status === 'error' && <span className="ml-3 text-sm font-medium text-destructive">Failed to create.</span>}
        </div>
      </form>
    </div>
  )
}
