function SideBar({folder,toggleModel}) {
    return(
 <div className="sidebar">
        <button className="sidebar-btn" onClick={(e) => toggleModel()}>Add Folder</button>
        <button className="sidebar-btn">Add File</button>
        <div >
            {folder.map((f)=>(
              
              <button key={f.id} className="sidebar-btn">{f.name}</button>
            ))}
        </div>
      </div>
    );
}

export default SideBar;