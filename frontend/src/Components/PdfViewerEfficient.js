import React from "react";
import { Worker, Viewer } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';

function PdfViewerEfficient({ fileUrl }) {

    return (
           <div
           className="col-md-6 col-10 mx-auto"
            style={{ height: "600px", border: "1px solid #ccc" }}
            onContextMenu={(e) => e.preventDefault()}
        >
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
                <Viewer
                    fileUrl="https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf"
                    defaultScale={1.0}
                    plugins={[]}
                />
            </Worker>
        </div>

    );
}

export default PdfViewerEfficient;
