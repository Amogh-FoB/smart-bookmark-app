'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [bookmarks, setBookmarks] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const router = useRouter()

  useEffect(() => {
    getUser()
    fetchBookmarks()
    subscribeRealtime()
  }, [])

  const getUser = async () => {
    const { data } = await supabase.auth.getUser()
    if (!data.user) router.push('/')
    else setUser(data.user)
  }

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    setBookmarks(data || [])
  }

  const addBookmark = async () => {
    if (!title || !url) return

    setIsAdding(true)
    await supabase.from('bookmarks').insert([
      { title, url, user_id: user.id }
    ])

    setTitle('')
    setUrl('')
    setIsAdding(false)
    await fetchBookmarks()
  }

  const deleteBookmark = async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id)
    await fetchBookmarks()
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const subscribeRealtime = () => {
    supabase
      .channel('bookmarks')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bookmarks' },
        () => fetchBookmarks()
      )
      .subscribe()
  }

  const filteredBookmarks = bookmarks.filter(b =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.url.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen py-8 px-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-start mb-12 animate-fadeInUp">
          <div>
            <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              My Bookmarks
            </h1>
            <p className="text-slate-400">
              {user?.email && `Welcome back, ${user.email.split('@')[0]}!`}
            </p>
          </div>
          <button
            onClick={signOut}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </button>
        </div>

        {/* Add Bookmark Section */}
        <div className="glass-effect rounded-2xl p-8 mb-12 backdrop-blur-md border border-slate-600/30 animate-slideIn shadow-2xl">
          <h2 className="text-2xl font-bold mb-6 text-white">Add a New Bookmark</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Bookmark title..."
                className="w-full rounded-lg px-4 py-3 bg-slate-700/50 border border-slate-600/50 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                onKeyPress={(e) => e.key === 'Enter' && addBookmark()}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">URL</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com..."
                className="w-full rounded-lg px-4 py-3 bg-slate-700/50 border border-slate-600/50 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                onKeyPress={(e) => e.key === 'Enter' && addBookmark()}
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={addBookmark}
                disabled={isAdding || !title || !url}
                className="w-full btn-primary rounded-lg py-3 text-white font-semibold disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 group"
              >
                <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {isAdding ? 'Adding...' : 'Add Bookmark'}
              </button>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-8 animate-slideIn" style={{ animationDelay: '0.1s' }}>
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bookmarks..."
              className="w-full rounded-lg px-4 pl-12 py-3 bg-slate-700/50 border border-slate-600/50 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
            />
          </div>
        </div>

        {/* Bookmarks Grid */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          {filteredBookmarks.length === 0 ? (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h6a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
              </svg>
              <h3 className="text-xl font-semibold text-slate-300 mb-2">No bookmarks yet</h3>
              <p className="text-slate-400">Create your first bookmark to get started!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBookmarks.map((b, i) => (
                <div
                  key={b.id}
                  className="card rounded-xl p-6 backdrop-blur-md shadow-lg hover:shadow-2xl group animate-scaleIn"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors duration-300 truncate">
                        {b.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 truncate">{b.url}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-between">
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-4 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-300 hover:bg-blue-600/40 hover:border-blue-500/50 transition-all duration-300 text-center text-sm font-semibold flex items-center justify-center gap-2 group"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Visit
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteBookmark(b.id)}
                      aria-label="Delete bookmark"
                      className="px-4 py-2 rounded-lg bg-red-600/20 border border-red-500/30 text-red-300 hover:bg-red-600/40 hover:border-red-500/50 transition-all duration-300 text-sm font-semibold hover:scale-110"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  <div className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-700/50">
                    {new Date(b.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats Footer */}
        <div className="mt-16 py-8 glass-effect rounded-2xl backdrop-blur-md border border-slate-600/30 text-center animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <div className="flex justify-around divide-x divide-slate-700/50">
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
                {filteredBookmarks.length}
              </div>
              <div className="text-slate-400 text-sm mt-2">Bookmarks</div>
            </div>
            <div className="px-12">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">
                100%
              </div>
              <div className="text-slate-400 text-sm mt-2">Organized</div>
            </div>
            <div className="pl-12">
              <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-cyan-300 bg-clip-text text-transparent">
                ♾️
              </div>
              <div className="text-slate-400 text-sm mt-2">Cloud Sync</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
