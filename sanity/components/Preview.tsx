import React from 'react';

interface PreviewProps {
    document: {
        displayed: {
            _type: string;
            slug?: { current: string };
        };
    };
}

export default function Preview({ document }: PreviewProps) {
    const { displayed } = document;

    // Determine the URL based on the document type
    let url = 'http://localhost:3000';

    if (displayed._type === 'page' && displayed.slug?.current) {
        url += `/${displayed.slug.current}`;
    } else if (displayed._type === 'homePage') {
        url += '/';
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ padding: '8px', borderBottom: '1px solid #eee', fontSize: '12px', color: '#666' }}>
                Previewing: {url}
            </div>
            <div style={{ flex: 1 }}>
                <iframe
                    src={url}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    title="Preview"
                />
            </div>
        </div>
    );
}
