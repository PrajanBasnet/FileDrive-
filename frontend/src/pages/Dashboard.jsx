import { useEffect, useState } from "react";
import Sidebar from "../components/SideBar";
import Popup from "../components/popup";

function Dashboard() {
    const [allFolder, SetAllFolder] = useState([]);
    const [childrenMap, SetChildrenMap] = useState({});
    const [openFolder, SetOpenFolder] = useState({});
    const [activeFolderId, SetActiveFolderId] = useState(null);
    const [selectedFolder, SetSelectedFolder] = useState(null);
    const [folderFiles, SetFolderFiles] = useState([]);

    const togglePopup = (folderId = null) => {
        SetActiveFolderId(folderId);
    };

    const allFolderFetch = async () => {
        try {
            const res = await fetch("/api/dashboard", {
                method: "GET",
                headers: { 'Content-Type': 'application/json' },
                credentials: "include"
            });

            if (!res.ok) {
                throw new Error("Fail to Fetch Folder");
            }
            const data = await res.json();
            console.log(data.folders);
            SetAllFolder(data.folders);

        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        allFolderFetch();
    }, []);

    const handleFolderClick = async (folderId) => {
        try {
            SetSelectedFolder(folderId);

            if (openFolder[folderId]) {
                SetOpenFolder((prev) => ({
                    ...prev,
                    [folderId]: false
                }));
            } else {
                SetOpenFolder((prev) => ({
                    ...prev,
                    [folderId]: true
                }));
            }

            const res = await fetch(`/api/folders/${folderId}`, {
                credentials: "include",
            });
            const data = await res.json();

            SetChildrenMap((prev) => ({
                ...prev,
                [folderId]: data.folders,
            }));
            SetFolderFiles(data.files);

        } catch (error) {
            console.log(error);
        }
    };

    const formatSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    return (
        <div className="dashboard">
            <Sidebar
                allfolder={allFolder}
                togglePopup={togglePopup}
                openFolder={openFolder}
                childrenMap={childrenMap}
                handleFolderClick={handleFolderClick}
            />
            <div className="content">
                {selectedFolder ? (
                    <div>
                        <h2>Files</h2>
                        {folderFiles.length === 0 ? (
                            <p>No files in this folder</p>
                        ) : (
                            <div className="fileList">
                                {folderFiles.map((file) => (
                                    <div key={file.id} className="fileItem">
                                        <span className="fileName">{file.name}</span>
                                        <span className="fileSize">{formatSize(file.size)}</span>
                                        <a href={file.storagePath} target="_blank" rel="noreferrer" className="fileDownload">Open</a>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    <h2>Select a folder to view files</h2>
                )}

                {activeFolderId && (
                    <Popup
                        folderId={activeFolderId}
                        togglePopup={togglePopup}
                        onFolderCreated={() => {
                            allFolderFetch();
                            if (selectedFolder) handleFolderClick(selectedFolder);
                        }}
                    />
                )}
            </div>
        </div>
    );
}

export default Dashboard;