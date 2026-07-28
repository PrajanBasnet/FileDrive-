import FolderItem from "./FolderItem";

function SideBar({ allfolder, openFolder, childrenMap, handleFolderClick, togglePopup }) {
    return (
        <div className="sidebar">
            <h2>Folders</h2>

            <div className="folderList">
                {allfolder.map((folder) => (
                    <FolderItem
                        key={folder.id}
                        folder={folder}
                        openFolder={openFolder}
                        togglePopup={togglePopup}
                        childrenMap={childrenMap}
                        handleFolderClick={handleFolderClick}
                    />
                ))}
            </div>
        </div>
    );
}

export default SideBar;