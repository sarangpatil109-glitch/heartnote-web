import React, { useState, useRef, useCallback, useId } from 'react'
import './Step4Media.css'

let _id = 0
const genId = () => `media_${++_id}`

function MediaThumb({ item, onDelete, onReplace, index }) {
  const replaceRef = useRef(null)

  return (
    <div className="media-thumb" style={{ animationDelay: `${index * 0.05}s` }}>
      {item.type === 'image' ? (
        <img src={item.previewUrl} alt={item.name} className="media-thumb__img" />
      ) : (
        <div className="media-thumb__video">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
          <span className="media-thumb__video-label">Video</span>
        </div>
      )}

      {/* Overlay actions */}
      <div className="media-thumb__overlay">
        <button
          className="media-thumb__action media-thumb__action--replace"
          onClick={() => replaceRef.current?.click()}
          title="Replace"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M1 4v6h6M23 20v-6h-6"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 0 1 3.51 15"/>
          </svg>
        </button>
        <button
          className="media-thumb__action media-thumb__action--delete"
          onClick={() => onDelete(item.id)}
          title="Remove"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <input
        ref={replaceRef}
        type="file"
        accept="image/*,video/*"
        className="media-thumb__file-input"
        onChange={e => onReplace(item.id, e.target.files[0])}
      />
    </div>
  )
}

export default function Step4Media({ media, onChange }) {
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef(null)

  const addFiles = useCallback((files) => {
    const newItems = Array.from(files).map(file => ({
      id:         genId(),
      type:       file.type.startsWith('video') ? 'video' : 'image',
      file,
      previewUrl: file.type.startsWith('video') ? null : URL.createObjectURL(file),
      name:       file.name,
    }))
    onChange([...media, ...newItems])
  }, [media, onChange])

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    addFiles(e.dataTransfer.files)
  }

  const handleDelete = (id) => {
    onChange(media.filter(m => m.id !== id))
  }

  const handleReplace = (id, file) => {
    if (!file) return
    onChange(media.map(m =>
      m.id === id
        ? { ...m, file, previewUrl: file.type.startsWith('video') ? null : URL.createObjectURL(file), name: file.name }
        : m
    ))
  }

  const photos = media.filter(m => m.type === 'image')
  const videos = media.filter(m => m.type === 'video')

  return (
    <div className="step-media">
      <div className="step-header">
        <h2 className="step-title">Upload your memories</h2>
        <p className="step-desc">Photos and videos that tell the story. Up to 50 photos, 3 videos.</p>
      </div>

      {/* Drop zone */}
      <div
        className={`media-drop${dragOver ? ' media-drop--over' : ''}`}
        onDragOver={e => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <div className="media-drop__icon">
          {dragOver ? (
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          ) : (
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="16 16 12 12 8 16"/>
              <line x1="12" y1="12" x2="12" y2="21"/>
              <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
            </svg>
          )}
        </div>
        <div className="media-drop__text">
          {dragOver ? 'Drop to add' : 'Drag & drop photos or videos here'}
        </div>
        <div className="media-drop__sub">or click to browse — JPG, PNG, GIF, MP4, MOV</div>
        <div className="media-drop__btn">Choose Files</div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          className="media-drop__input"
          onChange={e => addFiles(e.target.files)}
        />
      </div>

      {/* Stats bar */}
      {media.length > 0 && (
        <div className="media-stats">
          <div className="media-stat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
            </svg>
            {photos.length} photo{photos.length !== 1 ? 's' : ''}
          </div>
          <div className="media-stat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
            </svg>
            {videos.length} video{videos.length !== 1 ? 's' : ''}
          </div>
          <button
            className="media-clear"
            onClick={() => onChange([])}
          >
            Clear all
          </button>
        </div>
      )}

      {/* Preview grid */}
      {media.length > 0 && (
        <div className="media-grid">
          {media.map((item, i) => (
            <MediaThumb
              key={item.id}
              item={item}
              index={i}
              onDelete={handleDelete}
              onReplace={handleReplace}
            />
          ))}

          {/* Add more tile */}
          <button
            className="media-add-more"
            onClick={() => inputRef.current?.click()}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9"/>
              <line x1="12" y1="8" x2="12" y2="16"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            <span>Add more</span>
          </button>
        </div>
      )}

      {media.length === 0 && (
        <div className="media-hint">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          You can skip this step and add media later from your dashboard.
        </div>
      )}
    </div>
  )
}
