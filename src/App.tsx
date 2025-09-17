import { useState, useEffect } from "react";
import "./App.css"

const App  = () => {
  //Core notes 
 const [notes, setNotes] = useState(() => {
  const savedNotes = localStorage.getItem("notes");
  return savedNotes ? JSON.parse(savedNotes) : [];
});
  //2. Form state 
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("")

  //Filter 
  const [filter, setFilter] = useState("All");

  const AddNote = () => {
    if(!title.trim() || !content.trim()) return;
    const newTaskObj = {
      id: Date.now(),
      title,
      category,
      content,
    }
    setNotes([...notes, newTaskObj]);
    setTitle("");
    setContent("");
    setCategory("");
  }

  //Delete a note
    const deleteNote = (id: any) => {
    setNotes(notes.filter((note: any) => note.id !== id));
  };
  //Filternotes 
  const filteredNotes = 
    notes.filter((note: any) => {
      if(filter === "All") return true;
      return note.category === filter;
    });

   return(
      <div className="bg-gradient-to-b from-violet-500 to-sky-500 h-screen w-screen">
           <div className="flex justify-center">
              <h1 className="text-4xl pt-5 text-slate-700">Notes App</h1>
            </div>
            {/* Input field */}
            <div className="flex flex-col items-center gap-y-5 mt-5">
              <input className="text-center" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
              <textarea className="text-center" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" />
              <input className="text-center" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category"/>
              <button className="border px-4 py-2 bg-transparent hover:bg-blue-200 " onClick={AddNote}>Add a note</button>
            </div>
            {/* Filter */}
          <div className="mt-4 flex justify-center">
            {["All ", "Work ", "Personal"].map((f) => (
              <button key={f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="flex justify-center">
           <ul>
        {filteredNotes.map((note: any) => (
          <li key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.content}</p>
            <small>{note.category }</small>
            <button onClick={() => deleteNote(note.id)}>.❌</button>
          </li>
        ))}
      </ul>
      </div>
      </div>
  )
}

export default App;
