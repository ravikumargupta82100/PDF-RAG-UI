import { useState } from "react";

import api from "../services/api"
export const UploadForm = () => {

    const [file, setFile] = useState(null);

    function handleFileChange(event) {
        setFile(event.target.files[0]);
    }

    async function handleUpload() {

        if (!file) {
            alert("Please select a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);
        console.log(file);
        try {
            const res = await api.post(
                "api/document/upload", formData
            )

            alert("Upload success");
            console.log(res.data);
        }
        catch (err) {
            console.log(err);
            alert("Upload Failed");
        }
    }

    return (
        <div>
            <h2>Upload Document</h2>

            <input
                type="file"
                onChange={handleFileChange}
            />

            <button onClick={handleUpload}>
                Upload
            </button>
        </div>
    );
}

