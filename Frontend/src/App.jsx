import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [notes, setNotes] = useState([]);

  console.log("Hello Intigration");

  function fatchData() {
    axios.get("http://localhost:3000/api/notes/").then((res) => {
      setNotes(res.data.notes);
    });
  }
  useEffect(() => {
    fatchData();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    const { tital, discription } = e.target.elements;

    console.log(tital.value, discription.value);

    axios
      .post("http://localhost:3000/api/notes", {
        tital: tital.value,
        discription: discription.value,
      })
      .then((res) => {
        console.log(res.data);
        fatchData();

        e.target.reset();
      })
      .catch((err) => {
        console.log(err.message);
      });


  }

  function deleteHandler(noteId) {
    axios.delete("http://localhost:3000/api/notes/" + noteId).then((res) => {
      console.log(res.data);
      fatchData();
    });
  }



  function updateHandler(note) {
  const newTital = prompt("Enter new title", note.tital);
  const newDiscription = prompt("Enter new description", note.discription);

  if (!newTital || !newDiscription) return;

  axios
    .put("http://localhost:3000/api/notes/" + note._id, {
      tital: newTital,
      discription: newDiscription,
    })
    .then((res) => {
      console.log(res.data);
      fatchData();
    });
}

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="bg-black h-32 text-white flex items-center justify-center gap-8"
      >
        <input
          className="w-96 h-10 "
          name="tital"
          type="text"
          placeholder="Enter Tital..."
        />
        <input
          className="w-96 h-10 "
          name="discription"
          type="text"
          placeholder="Enter Discription..."
        />
        <button className="bg-emerald-600 px-5 py-3 rounded-md active:scale-95 cursor-pointer ">
          Create Note
        </button>
      </form>

      <div className=" h-screen bg-black">
        <div className="bg-black flex gap-8 text-white p-10 h-90 w-full flex-wrap">
          {notes.map((note, idx) => {
            return (
              <div
                key={idx}
                className="bg-gray-900 rounded-lg w-60 min-h-24 flex flex-col justify-center gap-12 items-center shadow-lg "
              >
                <h1 className="text-xl p-5 font-semibold break-words ">
                  {note.tital}
                </h1>
                <p className="text-sm text-gray-300 break-words ">
                  {note.discription}
                </p>
                <div className="flex gap-3 mt-5 ">
                  <button onClick={()=>{updateHandler(note)}} className="flex-1 px-3 py-2 bg-amber-300 rounded-md active:scale-95 cursor-pointer ">
                    Update
                  </button>
                  <button
                    onClick={() => {
                      deleteHandler(note._id);
                    }}
                    className="flex-1 px-3 py-2 bg-red-500 rounded-md active:scale-95 cursor-pointer "
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default App;
