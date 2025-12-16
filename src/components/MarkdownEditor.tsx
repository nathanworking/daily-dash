import { useState } from 'react'
import { X, FileText, Wand2, Save, Trash2, Loader2 } from 'lucide-react'
import { generateSampleMarkdown } from '../lib/markdown-parser'
import { useDashboard } from '../hooks/useDashboard'

interface MarkdownEditorProps {
  isOpen: boolean
  onClose: () => void
  onSave: (date: string) => void
  initialMarkdown?: string
  editingDate?: string
}

export function MarkdownEditor({
  isOpen,
  onClose,
  onSave,
  initialMarkdown = '',
  editingDate,
}: MarkdownEditorProps) {
  const [markdown, setMarkdown] = useState(initialMarkdown)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const { saveDashboardFromMarkdown, deleteDashboardForDate } = useDashboard()

  if (!isOpen) return null

  const handleGenerateSample = () => {
    setMarkdown(generateSampleMarkdown())
    setError('')
  }

  const handleSave = async () => {
    if (!markdown.trim()) {
      setError('Please enter some markdown content')
      return
    }

    setIsSaving(true)
    setError('')

    try {
      const dashboard = await saveDashboardFromMarkdown(markdown)
      onSave(dashboard.date)
      onClose()
      setMarkdown('')
    } catch {
      setError('Failed to save dashboard. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (editingDate && confirm('Delete this dashboard?')) {
      setIsSaving(true)
      try {
        await deleteDashboardForDate(editingDate)
        onClose()
        setMarkdown('')
      } catch {
        setError('Failed to delete dashboard.')
      } finally {
        setIsSaving(false)
      }
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[90vh] m-4 bg-card border border-border rounded-xl shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-hero" />
            <h2 className="font-cal text-lg">
              {editingDate ? 'Edit Dashboard' : 'Create Dashboard'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-hidden flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Paste your markdown file below. The format will be automatically parsed.
            </p>
            <button
              onClick={handleGenerateSample}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground border border-border-subtle hover:border-border rounded-md transition-colors"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Sample Template</span>
            </button>
          </div>

          <textarea
            value={markdown}
            onChange={(e) => {
              setMarkdown(e.target.value)
              setError('')
            }}
            placeholder={`# Wednesday, December 17

Subtitle: Today's Work · Priority Order
Status: Execution Day

## Human Mode
- Make lunch
- Cook dinner

## Hero Task
### Main Focus Task
- Description of what this task involves
...`}
            className="flex-1 w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground font-mono text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-hero/30 focus:border-hero/50 resize-none transition-all"
            spellCheck={false}
          />

          {error && (
            <p className="text-sm text-personal animate-in fade-in slide-in-from-top-1 duration-200">
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border-subtle bg-muted/30">
          <div>
            {editingDate && (
              <button
                onClick={handleDelete}
                disabled={isSaving}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-personal/80 hover:text-personal border border-personal/20 hover:border-personal/40 rounded-lg transition-colors disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 bg-hero text-background text-sm font-medium rounded-lg hover:bg-hero/90 focus:outline-none focus:ring-2 focus:ring-hero/50 focus:ring-offset-2 focus:ring-offset-card transition-all disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{isSaving ? 'Saving...' : 'Save Dashboard'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
