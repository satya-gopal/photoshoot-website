import { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { MoreVertical, Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { API_URL } from '../hooks/useContent';

// Backend FTP API URL (adjust according to your setup)

interface Image {
  id: number;
  sectionId: number | null;
  imageKey: string;
  imagePath: string;
  altText: string | null;
  order: number | null;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

function ImagesPage() {
  const [images, setImages] = useState<Image[]>([]);
  const [selectedImage, setSelectedImage] = useState<Image | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [dimensions, setDimensions] = useState<{[key: number]: {width: number, height: number}}>({});
  const [newImageFile, setNewImageFile] = useState<File | null>(null);
  const [newImagePreview, setNewImagePreview] = useState<string | null>(null);
  const [newImageDimensions, setNewImageDimensions] = useState<{width: number, height: number} | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string>('');

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const response = await fetch(`${API_URL}/api/images`);
      const data = await response.json();
      setImages(data);
    } catch (err) {
      console.error('Failed to fetch images:', err);
    }
  };

  const handleImageLoad = (imageId: number, e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setDimensions(prev => ({
      ...prev,
      [imageId]: { width: img.naturalWidth, height: img.naturalHeight }
    }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }

    setNewImageFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setNewImagePreview(result);

      // Get dimensions
      const img = new Image();
      img.onload = () => {
        setNewImageDimensions({ width: img.width, height: img.height });
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleReplaceImage = async () => {
    if (!selectedImage || !newImageFile) {
      alert('Please select an image to upload');
      return;
    }

    // Check dimensions
    const originalDim = dimensions[selectedImage.id];
    if (originalDim && newImageDimensions) {
      if (originalDim.width !== newImageDimensions.width || originalDim.height !== newImageDimensions.height) {
        const proceed = window.confirm(
          `⚠️ Dimension Mismatch!\n\n` +
          `Original: ${originalDim.width} × ${originalDim.height}px\n` +
          `New: ${newImageDimensions.width} × ${newImageDimensions.height}px\n\n` +
          `Different dimensions may disturb the view. Do you want to continue?`
        );
        if (!proceed) return;
      }
    }

    setUploading(true);
    setUploadProgress('Preparing upload...');

    try {
      // Create FormData to send the file
      const formData = new FormData();
      formData.append('image', newImageFile);
      formData.append('imageKey', selectedImage.imageKey);
      formData.append('imagePath', selectedImage.imagePath);
      formData.append('imageId', selectedImage.id.toString());

      setUploadProgress('Uploading to FTP server...');

      // Send to backend API endpoint
      const response = await fetch(`${API_URL}/api/images/replace-ftp`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setUploadProgress('Upload successful!');
        
        // Wait a bit to show success message
        setTimeout(() => {
          alert('✅ Image replaced successfully!\n\nThe image has been updated on the server.');
          
          // Force reload the image by adding a timestamp
          const updatedImages = images.map(img => {
            if (img.id === selectedImage.id) {
              return {
                ...img,
                imagePath: `${img.imagePath}?t=${Date.now()}`
              };
            }
            return img;
          });
          setImages(updatedImages);
          
          // Close modal and reset
          setShowUpdateModal(false);
          setSelectedImage(null);
          setNewImageFile(null);
          setNewImagePreview(null);
          setNewImageDimensions(null);
          setUploadProgress('');
        }, 1000);
      } else {
        throw new Error(result.message || 'Upload failed');
      }
    } catch (err) {
      console.error('Failed to replace image:', err);
      setUploadProgress('');
      alert(`❌ Failed to replace image:\n\n${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setUploading(false);
    }
  };

  const dimensionsMatch = () => {
    if (!selectedImage || !newImageDimensions) return true;
    const originalDim = dimensions[selectedImage.id];
    if (!originalDim) return true;
    return originalDim.width === newImageDimensions.width && originalDim.height === newImageDimensions.height;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Image Gallery</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <Card key={image.id} className="p-4">
              <div className="relative">
                <img
                  src={`${image.imagePath}`}
                //   onError={(e) => {
                //     (e.target as HTMLImageElement).src = '/placeholder.png';
                //   }}
                  onLoad={(e) => handleImageLoad(image.id, e)}
                  alt={image.altText || ''}
                  className="w-full h-48 object-cover rounded mb-3"
                />
                <button
                  onClick={() => {
                    setSelectedImage(image);
                    setShowUpdateModal(true);
                    setNewImageFile(null);
                    setNewImagePreview(null);
                    setNewImageDimensions(null);
                    setUploadProgress('');
                  }}
                  className="absolute top-2 right-2 bg-white rounded-full p-2 shadow hover:bg-gray-100 transition"
                >
                  <MoreVertical size={20} />
                </button>
              </div>
              
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-gray-700">Name:</p>
                  <p className="text-sm text-gray-600 break-all">{image.imageKey}</p>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-gray-700">Dimensions:</p>
                  <p className="text-sm text-gray-600">
                    {dimensions[image.id] 
                      ? `${dimensions[image.id].width} × ${dimensions[image.id].height}px`
                      : 'Loading...'}
                  </p>
                </div>

                <div>
                  <span
                    className={`inline-block px-2 py-1 text-xs rounded ${
                      image.isPublished
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {image.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Replace Image Modal */}
        {showUpdateModal && selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">Replace Image</h2>
              
              <div className="space-y-4">
                {/* Current Image Info */}
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3 text-blue-900">Current Image</h3>
                  <div className="flex gap-4 flex-col sm:flex-row">
                    <img
                      src={selectedImage.imagePath}
                      alt={selectedImage.altText || ''}
                      className="w-full sm:w-32 h-32 object-cover rounded border-2 border-blue-300"
                    />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm"><span className="font-medium">Name:</span> {selectedImage.imageKey}</p>
                      <p className="text-sm"><span className="font-medium">Dimensions:</span> {
                        dimensions[selectedImage.id] 
                          ? `${dimensions[selectedImage.id].width} × ${dimensions[selectedImage.id].height}px`
                          : 'Loading...'
                      }</p>
                      <p className="text-sm break-all"><span className="font-medium">Path:</span> {selectedImage.imagePath}</p>
                    </div>
                  </div>
                </div>

                {/* Important Notice */}
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <p className="font-semibold mb-1">Important:</p>
                    <p>Upload an image with the same dimensions ({
                      dimensions[selectedImage.id] 
                        ? `${dimensions[selectedImage.id].width} × ${dimensions[selectedImage.id].height}px`
                        : 'as current'
                    }) for best results. Different dimensions may disturb the layout.</p>
                  </div>
                </div>

                {/* Upload New Image */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-blue-400 transition">
                  <label className="flex flex-col items-center cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700 mb-1">Click to upload new image</span>
                    <span className="text-xs text-gray-500 text-center">
                      Recommended: {dimensions[selectedImage.id] 
                        ? `${dimensions[selectedImage.id].width} × ${dimensions[selectedImage.id].height}px`
                        : 'Same dimensions as current'}
                    </span>
                    <span className="text-xs text-gray-400 mt-1">Max file size: 10MB</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>
                </div>

                {/* New Image Preview */}
                {newImagePreview && newImageDimensions && (
                  <div className={`p-4 rounded-lg border ${dimensionsMatch() ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
                    <div className="flex items-start gap-3 mb-3">
                      {dimensionsMatch() ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h3 className={`font-semibold ${dimensionsMatch() ? 'text-green-900' : 'text-orange-900'}`}>
                          New Image Preview
                        </h3>
                        <p className={`text-sm ${dimensionsMatch() ? 'text-green-700' : 'text-orange-700'}`}>
                          Dimensions: {newImageDimensions.width} × {newImageDimensions.height}px
                          {!dimensionsMatch() && ' - Size mismatch!'}
                        </p>
                      </div>
                    </div>
                    <img
                      src={newImagePreview}
                      alt="Preview"
                      className="w-full max-h-64 object-contain rounded border-2"
                    />
                    <p className="text-xs text-gray-600 mt-2">
                      File: {newImageFile?.name} ({(newImageFile?.size! / 1024).toFixed(2)} KB)
                    </p>
                  </div>
                )}

                {/* Upload Progress */}
                {uploading && (
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                      <span className="text-sm font-medium text-blue-900">{uploadProgress}</span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button 
                    onClick={handleReplaceImage}
                    disabled={!newImageFile || uploading}
                    className="flex-1"
                  >
                    {uploading ? 'Uploading...' : 'Replace Image'}
                  </Button>
                  <Button
                    onClick={() => {
                      setShowUpdateModal(false);
                      setSelectedImage(null);
                      setNewImageFile(null);
                      setNewImagePreview(null);
                      setNewImageDimensions(null);
                      setUploadProgress('');
                    }}
                    variant="outline"
                    disabled={uploading}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImagesPage;