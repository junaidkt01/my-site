'use client'

import { useState } from 'react';
import { X } from 'lucide-react';

const ImageGallery = () => {
    const [selectedImage, setSelectedImage] = useState<any>(null);

    const images = [
        'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
        'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80',
        'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
        'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80',
        'https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=800&q=80',
        'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
        'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
        'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80'
    ];

    return (
        <>
            <style jsx>{`
        .gallery-container {
          padding-top: 100px;
          background: #fafafa;
          min-height: 100vh;
        }

        .collage-wrapper {
          max-width: 1600px;
          margin: 0 auto;
          column-count: 4;
          column-gap: 10px;
        }

        .collage-item {
          position: relative;
          break-inside: avoid;
          margin-bottom: 10px;
          overflow: hidden;
          border-radius: 4px;
          cursor: pointer;
          background: #e0e0e0;
        }

        .collage-item img {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.3s ease, filter 0.3s ease;
        }

        .collage-item:hover img {
          transform: scale(1.05);
          filter: brightness(1.1);
        }

        .lightbox {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .lightbox-content {
          max-width: 90%;
          max-height: 90%;
          position: relative;
        }

        .lightbox-content img {
          max-width: 100%;
          max-height: 90vh;
          object-fit: contain;
          border-radius: 4px;
        }

        .close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        @media (max-width: 1200px) {
          .collage-wrapper {
            column-count: 3;
          }
        }

        @media (max-width: 768px) {
          .collage-wrapper {
            column-count: 2;
          }
        }

        @media (max-width: 480px) {
          .collage-wrapper {
            column-count: 1;
          }
        }
      `}</style>

            <div className="gallery-container">
                <div className="collage-wrapper">
                    {images.map((src, index) => (
                        <div
                            key={index}
                            className="collage-item"
                            onClick={() => setSelectedImage(src)}
                        >
                            <img src={src} alt={`Gallery image ${index + 1}`} />
                        </div>
                    ))}
                </div>

                {selectedImage && (
                    <div className="lightbox" onClick={() => setSelectedImage(null)}>
                        <button
                            className="close-btn"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={24} />
                        </button>
                        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                            <img src={selectedImage} alt="Full size" />
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default ImageGallery;