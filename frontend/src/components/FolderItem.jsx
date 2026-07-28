import Popup from "./popup";

function FolderItem({ folder, openFolder, childrenMap, handleFolderClick, togglePopup }) {

    return (
        <div style={{ marginLeft: "20px" }}>
            <div
                className="sidebarFolder"
                onClick={(e) => {
                    e.stopPropagation();
                    handleFolderClick(folder.id);
                }}
            >
                📁 {folder.name}
                <div
                    onClick={(e) => {
                        e.stopPropagation(); // prevent opening/closing the folder
                        togglePopup(folder.id); // pass THIS folder's id
                    }}
                >
                    +
                </div>
            </div>

            {openFolder[folder.id] &&
                childrenMap[folder.id]?.map((child) => (
                    <FolderItem
                        key={child.id}
                        folder={child}
                        childrenMap={childrenMap}
                        openFolder={openFolder}
                        handleFolderClick={handleFolderClick}
                        togglePopup={togglePopup} // must pass down or nested "+" breaks
                    />
                ))}
        </div>
    );
}

export default FolderItem;