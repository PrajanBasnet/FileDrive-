import { useState } from "react";



function SideBar() {
      const [folder, SetFolder] = useState([]);
  const allFolder = async (e) => {
    try {
      const res = await fetch("/api/dashboard", {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      })
      const data = await res.json();
      
      if (res.ok) {
          SetFolder(data.folder)
      }
  
    } catch(error) {
      SetError("Error in All Folder");
    }
  }

    return (
        <div className="dashboard">
            <div className="sidebar">
                <button className="sidebar-btn" onClick={(e) => toggleModel()}>Add Folder</button>
                <button className="sidebar-btn">Add File</button>
                <div >
                    {folder.map((f) => (
                        <button key={f.id} className="sidebar-btn">{f.name}</button>
                    ))}
                </div>
            </div>
            <div className="content">
                <h1>Dashboard</h1>
            </div>
        </div>
    )
}