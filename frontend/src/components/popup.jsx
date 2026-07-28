import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Popup({ folderId, togglePopup, onFolderCreated }) {
    const navigate = useNavigate();
    const [newFolderName, setNewFolderName] = useState("");

    const fileUpload = async (e) => {
        e.preventDefault();
        try {
            const fileInput = document.querySelector('input[name="avatar"]');
            const file = fileInput.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('avatar', file);
            formData.append('folderId', folderId); // tell backend which folder this belongs to

            const res = await fetch('/api/fileupload', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) {
                throw new Error('Upload failed');
            }

            const data = await res.json();
            console.log('Uploaded:::', data);
            onFolderCreated?.();
            togglePopup(null);
        } catch (error) {
            console.error(error);
        }
    };

    const createFolder = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/folders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newFolderName, parentId: folderId }),
            });

            if (!res.ok) {
                throw new Error('Folder creation failed');
            }

            await res.json();
            onFolderCreated?.(); // refresh sidebar's folder tree
            togglePopup(null);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="popup">
            <div className="popup-content">
                <button className="close-btn" onClick={() => togglePopup(null)}>
                    ✕
                </button>

                <h2>Upload File</h2>
                <form onSubmit={fileUpload}>
                    <input type="file" name="avatar" />
                    <br />
                    <button type="submit">Upload</button>
                </form>

                <h2>New Folder</h2>
                <form onSubmit={createFolder}>
                    <input
                        type="text"
                        value={newFolderName}
                        onChange={(e) => setNewFolderName(e.target.value)}
                        placeholder="Folder name"
                    />
                    <button type="submit">Create</button>
                </form>
            </div>
        </div>
    );
}

export default Popup;