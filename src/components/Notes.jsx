import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { notes } from '../data/notes';
import { useReveal } from '../hooks/useReveal';

const Notes = () => {
  const [openId, setOpenId] = useState(notes[0]?.id || null);
  const [ref, isVisible] = useReveal();

  const toggleNote = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="notes" className="notes-section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <h2 className="section-heading">Notes</h2>

        <div className="notes-list">
          {notes.map((note) => {
            const isOpen = openId === note.id;
            return (
              <article className={`note-row ${isOpen ? 'open' : ''}`} key={note.id}>
                <button
                  type="button"
                  className="note-trigger"
                  onClick={() => toggleNote(note.id)}
                  aria-expanded={isOpen}
                >
                  <span className="note-date">{note.date}</span>
                  <h3 className="note-title">{note.title}</h3>
                  <span className="note-category">{note.category}</span>
                  <Plus size={16} className="note-chevron" aria-hidden="true" />
                </button>
                {isOpen && (
                  <div className="note-body note-body-with-media">
                    {note.image && (
                      <div className="note-thumb">
                        <img src={note.image} alt={note.title} loading="lazy" />
                      </div>
                    )}
                    <p>{note.content}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Notes;
