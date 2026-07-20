import { useEffect, useState } from "react";
import SideBar from "./SideBar";

function Dashboard() {
  const [show, SetShow] = useState(false);
  const [folderName, SetFolderName] = useState("");
  const [folder, SetFolder] = useState([]);
  const [error, SetError] = useState(null);

  const toggleModel = (e) => {
    SetShow(!show);
  }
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
  const submitFolder = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/dashboard", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folderName }),
      })
      const data = await res.json();

      if (!res.ok) {
        SetError(data.error || "Error in Submit Folder");
        return;
      }
      SetFolderName("");
      SetShow(false);
      allFolder();
    } catch (error) {
      SetError(error.message || "Login Failed");
    }
  }

useEffect(()=>{
 allFolder();
},[])
  return (
    <div className="dashboard">
            <SideBar folder={folder} toggleModel={toggleModel}></SideBar>
      <div className="content">
        <h1>Dashboard</h1>
      </div>

      {show && (
        <div className="model">
          <div className="overlay">
            <div className="model-content">
              <form onSubmit={submitFolder} method="POST">
                <label htmlFor="Enter Folder Name">Add Folder</label><br />
                <input type="text" value={folderName} onChange={(e) => SetFolderName(e.target.value)} name="folderName" id="folderName" placeholder="FolderName" />
                <br />
                <div>
                  <button onClick={(e) => toggleModel()} type="submit">Add Button</button>
                  <button onClick={(e) => toggleModel()}>close</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>

  )
}

export default Dashboard
