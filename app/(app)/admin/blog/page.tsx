'use client'

import { useEffect, useState } from 'react'
import { Trash2, Edit3, FileText, Eye } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { useIsAdmin } from '@/components/shared/use-is-admin'
import { redirect } from 'next/navigation'

type Post = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  published: boolean
  createdAt: string
  author: { name: string } | null
}

export default function AdminBlogPage() {
  const isAdmin = useIsAdmin()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  useEffect(() => {
    if (!isAdmin) redirect('/dashboard')
  }, [isAdmin])

  useEffect(() => {
    fetch('/api/posts')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Post[]) => {
        setPosts(data)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
        setStatus('error')
      })
  }, [])

  const handlePublish = async (id: string, published: boolean) => {
    setStatus('saving')
    const res = await fetch(`/api/posts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published }),
    })
    if (res.ok) {
      setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, published } : p)))
      setStatus('saved')
      setTimeout(() => setStatus('idle'), 2000)
    } else {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this post? This cannot be undone.')) return
    const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== id))
    }
  }

  if (loading) {
    return (
      <div className="mx-auto flex w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader eyebrow="Admin" title="Blog" description="Manage blog posts." />
        <p className="text-muted-foreground">Loading…</p>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <PageHeader eyebrow="Admin" title="Blog" description="Create and manage blog posts." />
        <Link href="/admin/blog/new">
          <Button>New post</Button>
        </Link>
      </div>

      {status === 'saved' && (
        <div className="rounded-md border border-success/50 bg-success/50 px-4 py-3 text-sm text-success-foreground">
          Post updated successfully.
        </div>
      )}
      {status === 'error' && (
        <div className="rounded-md border border-destructive/50 bg-destructive/50 px-4 py-3 text-sm text-destructive">
          Something went wrong. Please try again.
        </div>
      )}

      <Card elevated>
        <CardHeader>
          <CardTitle>All posts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="text-left pb-3 font-medium text-muted-foreground">Title</th>
                  <th className="text-left pb-3 font-medium text-muted-foreground">Slug</th>
                  <th className="text-left pb-3 font-medium text-muted-foreground">Author</th>
                  <th className="text-center pb-3 font-medium text-muted-foreground">Published</th>
                  <th className="text-left pb-3 font-medium text-muted-foreground">Created</th>
                  <th className="text-right pb-3 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-b border-border/50 hover:bg-muted/50">
                    <td className="py-4">
                      <Link href={`/blog/${post.slug}`} className="text-brand hover:underline">
                        {post.title}
                      </Link>
                    </td>
                    <td className="py-4 text-muted-foreground">{post.slug}</td>
                    <td className="py-4 text-muted-foreground">{post.author?.name ?? '—'}</td>
                    <td className="py-4 text-center">
                      <button
                        onClick={() => handlePublish(post.id, !post.published)}
                        className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                          post.published
                            ? 'bg-success/10 text-success-foreground border-success/20'
                            : 'bg-muted text-muted-foreground border-muted/50'
                        }`}
                      >
                        {post.published ? 'Published' : 'Draft'}
                      </button>
                    </td>
                    <td className="py-4 text-muted-foreground">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Eye className="size-4" />
                          </Button>
                        </Link>
                        <Link href={`/admin/blog/${post.id}/edit`}>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Edit3 className="size-4" />
                          </Button>
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {posts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-muted-foreground">
                      No posts yet. Create your first post.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
