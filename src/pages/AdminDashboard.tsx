// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '../components/ui/button';
// import { Card } from '../components/ui/card';
// import { API_URL } from '../hooks/useContent';

// interface Section {
//   id: number;
//   page: string;
//   sectionKey: string;
//   title: string | null;
//   description: string | null;
//   content: string | null;
//   isPublished: boolean;
//   createdAt: Date;
//   updatedAt: Date;
// }

// interface Image {
//   id: number;
//   sectionId: number | null;
//   imageKey: string;
//   imagePath: string;
//   altText: string | null;
//   order: number | null;
//   isPublished: boolean;
//   createdAt: Date;
//   updatedAt: Date;
// }

// export default function AdminDashboard() {
//   const [sections, setSections] = useState<Section[]>([]);
//   const [images, setImages] = useState<Image[]>([]);
//   const [editingSection, setEditingSection] = useState<Section | null>(null);
//   const [uploadingImage, setUploadingImage] = useState(false);
//   const [preview, setPreview] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     checkAuth();
//     fetchSections();
//     fetchImages();
//   }, []);

//   const checkAuth = async () => {
//     try {
//       const response = await fetch(`${API_URL}/api/auth/check`, {
//         credentials: 'include',
//       });
//       const data = await response.json();
      
//       // if (!data.authenticated) {
//       //   navigate('/admin/login');
//       // }
//     } catch (err) {
//       navigate('/admin/login');
//     }
//   };

//   const fetchSections = async () => {
//     try {
//       const response = await fetch(`${API_URL}/api/sections`);
//       const data = await response.json();
//       setSections(data);
//     } catch (err) {
//       console.error('Failed to fetch sections:', err);
//     }
//   };

//   const fetchImages = async () => {
//     try {
//       const response = await fetch(`${API_URL}/api/images`);
//       const data = await response.json();
//       setImages(data);
//     } catch (err) {
//       console.error('Failed to fetch images:', err);
//     }
//   };

//   const handleLogout = async () => {
//     try {
//       await fetch(`${API_URL}/api/auth/logout`, {
//         method: 'POST',
//         credentials: 'include',
//       });
//       navigate('/admin/login');
//     } catch (err) {
//       console.error('Logout failed:', err);
//     }
//   };

//   const handleUpdateSection = async (section: Section) => {
//     try {
//       const response = await fetch(`${API_URL}/api/sections/${section.id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include',
//         body: JSON.stringify(section),
//       });

//       if (response.ok) {
//         fetchSections();
//         setEditingSection(null);
//         alert('Section updated successfully!');
//       }
//     } catch (err) {
//       console.error('Failed to update section:', err);
//       alert('Failed to update section');
//     }
//   };

//   const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append('image', file);
//     formData.append('imageKey', `uploaded_${Date.now()}`);
//     formData.append('altText', '');

//     setUploadingImage(true);

//     try {
//       const response = await fetch(`${API_URL}/api/images/upload`, {
//         method: 'POST',
//         credentials: 'include',
//         body: formData,
//       });

//       if (response.ok) {
//         fetchImages();
//         alert('Image uploaded successfully!');
//       }
//     } catch (err) {
//       console.error('Failed to upload image:', err);
//       alert('Failed to upload image');
//     } finally {
//       setUploadingImage(false);
//     }
//   };

//   const handlePublishImage = async (image: Image) => {
//     try {
//       const response = await fetch(`${API_URL}/api/images/${image.id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include',
//         body: JSON.stringify({
//           ...image,
//           isPublished: !image.isPublished,
//         }),
//       });

//       if (response.ok) {
//         fetchImages();
//       }
//     } catch (err) {
//       console.error('Failed to update image:', err);
//     }
//   };

//   const handleDeleteImage = async (imageId: number) => {
//     if (!confirm('Are you sure you want to delete this image?')) return;

//     try {
//       const response = await fetch(`${API_URL}/api/images/${imageId}`, {
//         method: 'DELETE',
//         credentials: 'include',
//       });

//       if (response.ok) {
//         fetchImages();
//         alert('Image deleted successfully!');
//       }
//     } catch (err) {
//       console.error('Failed to delete image:', err);
//       alert('Failed to delete image');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-center mb-6">
//           <h1 className="text-3xl font-bold">Admin Dashboard</h1>
//           <div className="flex gap-4">
//             <Button
//               onClick={() => setPreview(!preview)}
//               variant="outline"
//             >
//               {preview ? 'Hide Preview' : 'Show Preview'}
//             </Button>
//             <Button onClick={handleLogout} variant="outline">
//               Logout
//             </Button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div>
//             <Card className="p-6">
//               <h2 className="text-xl font-bold mb-4">Content Sections</h2>
//               <div className="space-y-4">
//                 {sections.map((section) => (
//                   <div key={section.id} className="border-b pb-4">
//                     {editingSection?.id === section.id ? (
//                       <div className="space-y-2">
//                         <input
//                           type="text"
//                           value={editingSection.title || ''}
//                           onChange={(e) =>
//                             setEditingSection({
//                               ...editingSection,
//                               title: e.target.value,
//                             })
//                           }
//                           className="w-full px-3 py-2 border rounded"
//                           placeholder="Title"
//                         />
//                         <textarea
//                           value={editingSection.description || ''}
//                           onChange={(e) =>
//                             setEditingSection({
//                               ...editingSection,
//                               description: e.target.value,
//                             })
//                           }
//                           className="w-full px-3 py-2 border rounded"
//                           placeholder="Description"
//                           rows={3}
//                         />
//                         <div className="flex items-center gap-2">
//                           <input
//                             type="checkbox"
//                             checked={editingSection.isPublished}
//                             onChange={(e) =>
//                               setEditingSection({
//                                 ...editingSection,
//                                 isPublished: e.target.checked,
//                               })
//                             }
//                           />
//                           <label>Published</label>
//                         </div>
//                         <div className="flex gap-2">
//                           <Button
//                             onClick={() => handleUpdateSection(editingSection)}
//                             size="sm"
//                           >
//                             Save
//                           </Button>
//                           <Button
//                             onClick={() => setEditingSection(null)}
//                             variant="outline"
//                             size="sm"
//                           >
//                             Cancel
//                           </Button>
//                         </div>
//                       </div>
//                     ) : (
//                       <div>
//                         <div className="flex justify-between items-start">
//                           <div>
//                             <h3 className="font-semibold">{section.title}</h3>
//                             <p className="text-sm text-gray-600">
//                               {section.description}
//                             </p>
//                             <p className="text-xs text-gray-400">
//                               {section.page} - {section.sectionKey}
//                             </p>
//                           </div>
//                           <div className="flex gap-2">
//                             <span
//                               className={`px-2 py-1 text-xs rounded ${
//                                 section.isPublished
//                                   ? 'bg-green-100 text-green-800'
//                                   : 'bg-gray-100 text-gray-800'
//                               }`}
//                             >
//                               {section.isPublished ? 'Published' : 'Draft'}
//                             </span>
//                             <Button
//                               onClick={() => setEditingSection(section)}
//                               size="sm"
//                               variant="outline"
//                             >
//                               Edit
//                             </Button>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </Card>
//           </div>

//           <div>
//             <Card className="p-6">
//               <h2 className="text-xl font-bold mb-4">Image Gallery</h2>
              
//               <div className="mb-4">
//                 <label className="block">
//                   <span className="sr-only">Choose image</span>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageUpload}
//                     disabled={uploadingImage}
//                     className="block w-full text-sm text-gray-500
//                       file:mr-4 file:py-2 file:px-4
//                       file:rounded file:border-0
//                       file:text-sm file:font-semibold
//                       file:bg-blue-50 file:text-blue-700
//                       hover:file:bg-blue-100"
//                   />
//                 </label>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 {images.map((image) => (
//                   <div key={image.id} className="border rounded p-2">
//                     <img
//                       src={`${API_URL}${image.imagePath}`}
//                       onError={(e) => {
//                         (e.target as HTMLImageElement).src = '/placeholder.png';
//                       }}
//                       alt={image.altText || ''}
//                       className="w-full h-32 object-cover rounded mb-2"
//                     />
//                     <p className="text-xs text-gray-600 mb-2">{image.imageKey}</p>
//                     <div className="flex gap-2">
//                       <Button
//                         onClick={() => handlePublishImage(image)}
//                         size="sm"
//                         variant={image.isPublished ? 'outline' : 'default'}
//                       >
//                         {image.isPublished ? 'Unpublish' : 'Publish'}
//                       </Button>
//                       <Button
//                         onClick={() => handleDeleteImage(image.id)}
//                         size="sm"
//                         variant="outline"
//                       >
//                         Delete
//                       </Button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </Card>
//           </div>
//         </div>

//         {preview && (
//           <div className="mt-6">
//             <Card className="p-6">
//               <h2 className="text-xl font-bold mb-4">Preview (Published Content Only)</h2>
//               <div className="space-y-4">
//                 {sections
//                   .filter((s) => s.isPublished)
//                   .map((section) => (
//                     <div key={section.id} className="border-b pb-4">
//                       <h3 className="text-2xl font-bold">{section.title}</h3>
//                       <p className="text-gray-600">{section.description}</p>
//                     </div>
//                   ))}
//               </div>
//             </Card>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Image as ImageIcon } from 'lucide-react';
import { API_URL } from '../hooks/useContent';
import ImagesPage from './AdminImages';

interface Section {
  id: number;
  page: string;
  sectionKey: string;
  title: string | null;
  description: string | null;
  content: string | null;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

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

// existing packages
interface Package {
  id: number;
  discount: string;
  title: string;
  badge: string | null;
  isPublished: boolean;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type NewPackage = {
  discount: string;
  title: string;
  badge: string;
  isPublished: boolean;
  order: number;
};

// ⭐ menupackages (matches your DB schema)
interface MenuPackage {
  id: number;
  category: string;
  title: string;
  duration: string;
  features: string[];
  videoDetails: string[] | null;
  complimentaryItems: string[] | null;
  originalPrice: string;
  price: string;
  discount: string | null;
  badge: string | null;
  isPublished: boolean;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type NewMenuPackage = {
  category: string;
  title: string;
  duration: string;
  featuresText: string;            // textarea, one feature per line
  videoDetailsText: string;        // textarea
  complimentaryItemsText: string;  // textarea
  originalPrice: string;
  price: string;
  discount: string;
  badge: string;
  isPublished: boolean;
  order: number;
};

// 👇 matches your reviews DB schema
interface Review {
  id: number;
  name: string;        // "Christopher L."
  text: string;        // review content
  rating: number;      // 1–5
  platform: string;    // "google" / "instagram" / "website"
  yearsAgo: string;    // "1 year ago"
  isPublished: boolean;
  createdAt?: Date;
}

type NewReview = {
  name: string;
  text: string;
  rating: number;
  platform: string;
  yearsAgo: string;
  isPublished: boolean;
};

// Main Dashboard Component
export default function AdminDashboard() {
  const [sections, setSections] = useState<Section[]>([]);
  const [images, setImages] = useState<Image[]>([]);
  const [editingSection, setEditingSection] = useState<Section | null>(null);

  // 📦 packages state
  const [packages, setPackages] = useState<Package[]>([]);
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [newPackage, setNewPackage] = useState<NewPackage>({
    discount: '',
    title: '',
    badge: '',
    isPublished: true,
    order: 0,
  });

  // ⭐ menupackages state
  const [menuPackages, setMenuPackages] = useState<MenuPackage[]>([]);
  const [editingMenuPackage, setEditingMenuPackage] = useState<MenuPackage | null>(null);
  const [newMenuPackage, setNewMenuPackage] = useState<NewMenuPackage>({
    category: 'babyshoot',
    title: '',
    duration: '',
    featuresText: '',
    videoDetailsText: '',
    complimentaryItemsText: '',
    originalPrice: '',
    price: '',
    discount: '',
    badge: '',
    isPublished: true,
    order: 0,
  });

  // ⭐ reviews state
  const [reviews, setReviews] = useState<Review[]>([]);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [newReview, setNewReview] = useState<NewReview>({
    name: '',
    text: '',
    rating: 5,
    platform: 'google',
    yearsAgo: '1 year ago',
    isPublished: true,
  });

  const [uploadingImage, setUploadingImage] = useState(false);
  const [preview, setPreview] = useState(false);
  const [currentView, setCurrentView] = useState<'dashboard' | 'images'>('dashboard');
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
    fetchSections();
    fetchImages();
    fetchPackages();
    fetchMenuPackages();
    fetchReviews();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch(`${API_URL}/api/auth/check`, {
        credentials: 'include',
      });
      await response.json();
      // if (!data.authenticated) navigate('/admin/login');
    } catch (err) {
      navigate('/admin/login');
    }
  };

  const fetchSections = async () => {
    try {
      const response = await fetch(`${API_URL}/api/sections`);
      const data = await response.json();
      setSections(data);
    } catch (err) {
      console.error('Failed to fetch sections:', err);
    }
  };

  const fetchImages = async () => {
    try {
      const response = await fetch(`${API_URL}/api/images`);
      const data = await response.json();
      setImages(data);
    } catch (err) {
      console.error('Failed to fetch images:', err);
    }
  };

  // ======================
  // 📦 PACKAGES API CALLS
  // ======================

  // GET /api/packages
  const fetchPackages = async () => {
    try {
      const response = await fetch(`${API_URL}/api/packages`);
      const data = await response.json();
      setPackages(data);
    } catch (err) {
      console.error('Failed to fetch packages:', err);
    }
  };

  // POST /api/packages
  const handleCreatePackage = async () => {
    if (!newPackage.discount || !newPackage.title) {
      alert('Discount and Title are required');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/packages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(newPackage),
      });

      if (!response.ok) {
        alert('Failed to create package');
        return;
      }

      const created: Package = await response.json();
      setPackages((prev) => [...prev, created]);
      setNewPackage({
        discount: '',
        title: '',
        badge: '',
        isPublished: true,
        order: 0,
      });
      alert('Package created successfully!');
    } catch (err) {
      console.error('Failed to create package:', err);
      alert('Failed to create package');
    }
  };

  // PUT /api/packages/:id
  const handleUpdatePackage = async (pkg: Package) => {
    try {
      const response = await fetch(`${API_URL}/api/packages/${pkg.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(pkg),
      });

      if (!response.ok) {
        alert('Failed to update package');
        return;
      }

      const updated: Package = await response.json();
      setPackages((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
      setEditingPackage(null);
      alert('Package updated successfully!');
    } catch (err) {
      console.error('Failed to update package:', err);
      alert('Failed to update package');
    }
  };

  // DELETE /api/packages/:id
  const handleDeletePackage = async (id: number) => {
    if (!confirm('Are you sure you want to delete this package?')) return;

    try {
      const response = await fetch(`${API_URL}/api/packages/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!response.ok) {
        alert('Failed to delete package');
        return;
      }

      setPackages((prev) => prev.filter((p) => p.id !== id));
      alert('Package deleted successfully!');
    } catch (err) {
      console.error('Failed to delete package:', err);
      alert('Failed to delete package');
    }
  };

  // ======================
  // ⭐ MENUPACKAGES API CALLS
  // ======================

  // GET /api/menupackages
  const fetchMenuPackages = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/menupackages`);
      const data = await response.json();
      setMenuPackages(data);
    } catch (err) {
      console.error('Failed to fetch menu packages:', err);
    }
  };

  // POST /api/menupackages
  const handleCreateMenuPackage = async () => {
    if (!newMenuPackage.category || !newMenuPackage.title || !newMenuPackage.duration) {
      alert('Category, Title and Duration are required');
      return;
    }

    const body = {
      category: newMenuPackage.category,
      title: newMenuPackage.title,
      duration: newMenuPackage.duration,
      features: newMenuPackage.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      videoDetails: newMenuPackage.videoDetailsText
        ? newMenuPackage.videoDetailsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      complimentaryItems: newMenuPackage.complimentaryItemsText
        ? newMenuPackage.complimentaryItemsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      originalPrice: newMenuPackage.originalPrice,
      price: newMenuPackage.price,
      discount: newMenuPackage.discount || null,
      badge: newMenuPackage.badge || null,
      isPublished: newMenuPackage.isPublished,
      order: newMenuPackage.order,
    };

    try {
      const response = await fetch(`${API_URL}/api/menupackages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        alert('Failed to create menu package');
        return;
      }

      const created: MenuPackage = await response.json();
      setMenuPackages((prev) => [...prev, created]);
      setNewMenuPackage({
        category: 'babyshoot',
        title: '',
        duration: '',
        featuresText: '',
        videoDetailsText: '',
        complimentaryItemsText: '',
        originalPrice: '',
        price: '',
        discount: '',
        badge: '',
        isPublished: true,
        order: 0,
      });
      alert('Menu package created successfully!');
    } catch (err) {
      console.error('Failed to create menu package:', err);
      alert('Failed to create menu package');
    }
  };

  // PUT /api/menupackages/:id
  const handleUpdateMenuPackage = async (mp: MenuPackage) => {
    try {
      const response = await fetch(`https://localhost:3001/api/menupackages/${mp.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(mp),
      });

      if (!response.ok) {
        alert('Failed to update menu package');
        return;
      }

      const updated: MenuPackage = await response.json();
      setMenuPackages((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
      setEditingMenuPackage(null);
      alert('Menu package updated successfully!');
    } catch (err) {
      console.error('Failed to update menu package:', err);
      alert('Failed to update menu package');
    }
  };

  // DELETE /api/menupackages/:id
  const handleDeleteMenuPackage = async (id: number) => {
    if (!confirm('Are you sure you want to delete this menu package?')) return;

    try {
      const response = await fetch(`${API_URL}/api/menupackages/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!response.ok) {
        alert('Failed to delete menu package');
        return;
      }

      setMenuPackages((prev) => prev.filter((p) => p.id !== id));
      alert('Menu package deleted successfully!');
    } catch (err) {
      console.error('Failed to delete menu package:', err);
      alert('Failed to delete menu package');
    }
  };

  // ======================
  // ⭐ REVIEWS API CALLS
  // ======================

  // GET /api/reviews
  const fetchReviews = async () => {
    try {
      const response = await fetch(`${API_URL}/api/reviews`);
      const data = await response.json();
      setReviews(data);
    } catch (err) {
      console.error('Failed to fetch reviews:', err);
    }
  };

  // POST /api/reviews
  const handleCreateReview = async () => {
    if (!newReview.name || !newReview.text) {
      alert('Name and Review text are required');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(newReview),
      });

      if (!response.ok) {
        alert('Failed to create review');
        return;
      }

      const created: Review = await response.json();
      setReviews((prev) => [...prev, created]);
      setNewReview({
        name: '',
        text: '',
        rating: 5,
        platform: 'google',
        yearsAgo: '1 year ago',
        isPublished: true,
      });
      alert('Review created successfully!');
    } catch (err) {
      console.error('Failed to create review:', err);
      alert('Failed to create review');
    }
  };

  // PUT /api/reviews/:id
  const handleUpdateReview = async (review: Review) => {
    try {
      const response = await fetch(`${API_URL}/api/reviews/${review.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(review),
      });

      if (!response.ok) {
        alert('Failed to update review');
        return;
      }

      const updated: Review = await response.json();
      setReviews((prev) =>
        prev.map((r) => (r.id === updated.id ? updated : r))
      );
      setEditingReview(null);
      alert('Review updated successfully!');
    } catch (err) {
      console.error('Failed to update review:', err);
      alert('Failed to update review');
    }
  };

  // DELETE /api/reviews/:id
  const handleDeleteReview = async (id: number) => {
    if (!confirm('Are you sure you want to delete this review?')) return;

    try {
      const response = await fetch(`${API_URL}/api/reviews/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!response.ok) {
        alert('Failed to delete review');
        return;
      }

      setReviews((prev) => prev.filter((r) => r.id !== id));
      alert('Review deleted successfully!');
    } catch (err) {
      console.error('Failed to delete review:', err);
      alert('Failed to delete review');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const handleUpdateSection = async (section: Section) => {
    try {
      const response = await fetch(`${API_URL}/api/sections/${section.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(section),
      });

      if (response.ok) {
        fetchSections();
        setEditingSection(null);
        alert('Section updated successfully!');
      }
    } catch (err) {
      console.error('Failed to update section:', err);
      alert('Failed to update section');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);
    formData.append('imageKey', `uploaded_${Date.now()}`);
    formData.append('altText', '');

    setUploadingImage(true);

    try {
      const response = await fetch(`${API_URL}/api/images/upload`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });

      if (response.ok) {
        fetchImages();
        alert('Image uploaded successfully!');
      }
    } catch (err) {
      console.error('Failed to upload image:', err);
      alert('Failed to upload image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handlePublishImage = async (image: Image) => {
    try {
      const response = await fetch(`${API_URL}/api/images/${image.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          ...image,
          isPublished: !image.isPublished,
        }),
      });

      if (response.ok) {
        fetchImages();
      }
    } catch (err) {
      console.error('Failed to update image:', err);
    }
  };

  const handleDeleteImage = async (imageId: number) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
      const response = await fetch(`${API_URL}/api/images/${imageId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        fetchImages();
        alert('Image deleted successfully!');
      }
    } catch (err) {
      console.error('Failed to delete image:', err);
      alert('Failed to delete image');
    }
  };

  if (currentView === 'images') {
    return (
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex gap-6">
              <button
                onClick={() => setCurrentView('dashboard')}
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                Dashboard
              </button>
              <button
                onClick={() => setCurrentView('images')}
                className="flex items-center gap-2 text-blue-600 font-medium"
              >
                <ImageIcon size={20} />
                Images
              </button>
            </div>
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>
        </nav>
        <ImagesPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm mb-6">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex gap-6">
            <button
              onClick={() => setCurrentView('dashboard')}
              className="text-blue-600 font-medium"
            >
              Dashboard
            </button>
            <button
              onClick={() => setCurrentView('images')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
            >
              <ImageIcon size={20} />
              Images
            </button>
          </div>
          <div className="flex gap-4">
            <Button
              onClick={() => setPreview(!preview)}
              variant="outline"
            >
              {preview ? 'Hide Preview' : 'Show Preview'}
            </Button>
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        <div className="grid grid-cols-1 gap-6">
          {/* CONTENT SECTIONS */}
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Content Sections</h2>
            <div className="space-y-4">
              {sections.map((section) => (
                <div key={section.id} className="border-b pb-4">
                  {editingSection?.id === section.id ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editingSection.title || ''}
                        onChange={(e) =>
                          setEditingSection({
                            ...editingSection,
                            title: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Title"
                      />
                      <textarea
                        value={editingSection.description || ''}
                        onChange={(e) =>
                          setEditingSection({
                            ...editingSection,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Description"
                        rows={3}
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={editingSection.isPublished}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              isPublished: e.target.checked,
                            })
                          }
                        />
                        <label>Published</label>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleUpdateSection(editingSection)}
                          size="sm"
                        >
                          Save
                        </Button>
                        <Button
                          onClick={() => setEditingSection(null)}
                          variant="outline"
                          size="sm"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{section.title}</h3>
                          <p className="text-sm text-gray-600">
                            {section.description}
                          </p>
                          <p className="text-xs text-gray-400">
                            {section.page} - {section.sectionKey}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <span
                            className={`px-2 py-1 text-xs rounded ${
                              section.isPublished
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {section.isPublished ? 'Published' : 'Draft'}
                          </span>
                          <Button
                            onClick={() => setEditingSection(section)}
                            size="sm"
                            variant="outline"
                          >
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* 📦 PACKAGES */}
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Packages</h2>

            {/* (Optional) Add New Package UI – you can re-enable handleCreatePackage here if you want */}

            {/* List Packages */}
            <div className="space-y-4">
              {packages.map((pkg) => (
                <div key={pkg.id} className="border-b pb-4">
                  {editingPackage?.id === pkg.id ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editingPackage.discount}
                        onChange={(e) =>
                          setEditingPackage({
                            ...editingPackage,
                            discount: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Discount"
                      />
                      <textarea
                        value={editingPackage.title}
                        onChange={(e) =>
                          setEditingPackage({
                            ...editingPackage,
                            title: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Title"
                        rows={3}
                      />
                      <input
                        type="text"
                        value={editingPackage.badge ?? ''}
                        onChange={(e) =>
                          setEditingPackage({
                            ...editingPackage,
                            badge: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Badge"
                      />
                      <div className="grid grid-cols-2 gap-3 items-center">
                        <input
                          type="number"
                          value={editingPackage.order}
                          onChange={(e) =>
                            setEditingPackage({
                              ...editingPackage,
                              order: Number(e.target.value),
                            })
                          }
                          className="px-3 py-2 border rounded"
                          placeholder="Order"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={editingPackage.isPublished}
                            onChange={(e) =>
                              setEditingPackage({
                                ...editingPackage,
                                isPublished: e.target.checked,
                              })
                            }
                          />
                          <label>Published</label>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() =>
                            editingPackage && handleUpdatePackage(editingPackage)
                          }
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingPackage(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">
                            {pkg.discount}
                          </span>
                          {pkg.badge && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-100 text-yellow-800">
                              {pkg.badge}
                            </span>
                          )}
                        </div>
                        <pre className="whitespace-pre-wrap text-sm text-gray-700">
                          {pkg.title}
                        </pre>
                        <p className="text-xs text-gray-400 mt-1">
                          Order: {pkg.order}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <span
                          className={`px-2 py-1 text-xs rounded ${
                            pkg.isPublished
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {pkg.isPublished ? 'Published' : 'Draft'}
                        </span>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingPackage(pkg)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeletePackage(pkg.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {packages.length === 0 && (
                <p className="text-sm text-gray-500">No packages found.</p>
              )}
            </div>
          </Card>

          {/* 🍱 MENU PACKAGES (NEW SECTION) */}
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Menu Packages (by Category)</h2>

            {/* Add New Menu Package */}
            <div className="mb-6 space-y-2 border-b pb-4">
              <h3 className="font-semibold">Add New Menu Package</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <select
                  className="px-3 py-2 border rounded"
                  value={newMenuPackage.category}
                  onChange={(e) =>
                    setNewMenuPackage((prev) => ({ ...prev, category: e.target.value }))
                  }
                >
                  <option value="babyshoot">Baby Shoot</option>
                  <option value="newbornshoot">Newborn Shoot</option>
                  <option value="modelshoot">Model Shoot</option>
                  <option value="maternityshoot">Maternity Shoot</option>
                  <option value="birthdayshoot">Birthday Shoot</option>
                </select>
                <input
                  type="text"
                  placeholder="Title (e.g. Package 1)"
                  className="px-3 py-2 border rounded"
                  value={newMenuPackage.title}
                  onChange={(e) =>
                    setNewMenuPackage((prev) => ({ ...prev, title: e.target.value }))
                  }
                />
                <input
                  type="text"
                  placeholder="Duration (e.g. 2 Hour's Shoot)"
                  className="px-3 py-2 border rounded"
                  value={newMenuPackage.duration}
                  onChange={(e) =>
                    setNewMenuPackage((prev) => ({ ...prev, duration: e.target.value }))
                  }
                />
              </div>

              <textarea
                placeholder="Features (one per line)"
                className="w-full mt-3 px-3 py-2 border rounded"
                rows={3}
                value={newMenuPackage.featuresText}
                onChange={(e) =>
                  setNewMenuPackage((prev) => ({
                    ...prev,
                    featuresText: e.target.value,
                  }))
                }
              />
              <textarea
                placeholder="Video details (one per line, optional)"
                className="w-full mt-3 px-3 py-2 border rounded"
                rows={3}
                value={newMenuPackage.videoDetailsText}
                onChange={(e) =>
                  setNewMenuPackage((prev) => ({
                    ...prev,
                    videoDetailsText: e.target.value,
                  }))
                }
              />
              <textarea
                placeholder="Complimentary items (one per line, optional)"
                className="w-full mt-3 px-3 py-2 border rounded"
                rows={3}
                value={newMenuPackage.complimentaryItemsText}
                onChange={(e) =>
                  setNewMenuPackage((prev) => ({
                    ...prev,
                    complimentaryItemsText: e.target.value,
                  }))
                }
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                <input
                  type="text"
                  placeholder="Original price (e.g. 21,000)"
                  className="px-3 py-2 border rounded"
                  value={newMenuPackage.originalPrice}
                  onChange={(e) =>
                    setNewMenuPackage((prev) => ({
                      ...prev,
                      originalPrice: e.target.value,
                    }))
                  }
                />
                <input
                  type="text"
                  placeholder="Offer price (e.g. 14,999)"
                  className="px-3 py-2 border rounded"
                  value={newMenuPackage.price}
                  onChange={(e) =>
                    setNewMenuPackage((prev) => ({
                      ...prev,
                      price: e.target.value,
                    }))
                  }
                />
                <input
                  type="text"
                  placeholder="Discount label (optional, e.g. 40%)"
                  className="px-3 py-2 border rounded"
                  value={newMenuPackage.discount}
                  onChange={(e) =>
                    setNewMenuPackage((prev) => ({
                      ...prev,
                      discount: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                <input
                  type="text"
                  placeholder="Badge (optional, e.g. Best Package)"
                  className="px-3 py-2 border rounded"
                  value={newMenuPackage.badge}
                  onChange={(e) =>
                    setNewMenuPackage((prev) => ({
                      ...prev,
                      badge: e.target.value,
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Order"
                  className="px-3 py-2 border rounded"
                  value={newMenuPackage.order}
                  onChange={(e) =>
                    setNewMenuPackage((prev) => ({
                      ...prev,
                      order: Number(e.target.value),
                    }))
                  }
                />
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newMenuPackage.isPublished}
                    onChange={(e) =>
                      setNewMenuPackage((prev) => ({
                        ...prev,
                        isPublished: e.target.checked,
                      }))
                    }
                  />
                  <label>Published</label>
                </div>
              </div>

              <Button onClick={handleCreateMenuPackage} size="sm" className="mt-3">
                Add Menu Package
              </Button>
            </div>

            {/* List Menu Packages */}
            <div className="space-y-4">
              {menuPackages.map((mp) => (
                <div key={mp.id} className="border-b pb-4">
                  {editingMenuPackage?.id === mp.id ? (
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input
                          type="text"
                          className="px-3 py-2 border rounded"
                          value={editingMenuPackage.category}
                          onChange={(e) =>
                            setEditingMenuPackage({
                              ...editingMenuPackage,
                              category: e.target.value,
                            })
                          }
                          placeholder="Category"
                        />
                        <input
                          type="text"
                          className="px-3 py-2 border rounded"
                          value={editingMenuPackage.title}
                          onChange={(e) =>
                            setEditingMenuPackage({
                              ...editingMenuPackage,
                              title: e.target.value,
                            })
                          }
                          placeholder="Title"
                        />
                        <input
                          type="text"
                          className="px-3 py-2 border rounded"
                          value={editingMenuPackage.duration}
                          onChange={(e) =>
                            setEditingMenuPackage({
                              ...editingMenuPackage,
                              duration: e.target.value,
                            })
                          }
                          placeholder="Duration"
                        />
                      </div>

                      <textarea
                        className="w-full px-3 py-2 border rounded"
                        rows={3}
                        value={editingMenuPackage.features.join('\n')}
                        onChange={(e) =>
                          setEditingMenuPackage({
                            ...editingMenuPackage,
                            features: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="Features (one per line)"
                      />
                      <textarea
                        className="w-full px-3 py-2 border rounded"
                        rows={3}
                        value={(editingMenuPackage.videoDetails || []).join('\n')}
                        onChange={(e) =>
                          setEditingMenuPackage({
                            ...editingMenuPackage,
                            videoDetails: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="Video details (one per line)"
                      />
                      <textarea
                        className="w-full px-3 py-2 border rounded"
                        rows={3}
                        value={(editingMenuPackage.complimentaryItems || []).join('\n')}
                        onChange={(e) =>
                          setEditingMenuPackage({
                            ...editingMenuPackage,
                            complimentaryItems: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="Complimentary items (one per line)"
                      />

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input
                          type="text"
                          className="px-3 py-2 border rounded"
                          value={editingMenuPackage.originalPrice}
                          onChange={(e) =>
                            setEditingMenuPackage({
                              ...editingMenuPackage,
                              originalPrice: e.target.value,
                            })
                          }
                          placeholder="Original price"
                        />
                        <input
                          type="text"
                          className="px-3 py-2 border rounded"
                          value={editingMenuPackage.price}
                          onChange={(e) =>
                            setEditingMenuPackage({
                              ...editingMenuPackage,
                              price: e.target.value,
                            })
                          }
                          placeholder="Offer price"
                        />
                        <input
                          type="text"
                          className="px-3 py-2 border rounded"
                          value={editingMenuPackage.discount || ''}
                          onChange={(e) =>
                            setEditingMenuPackage({
                              ...editingMenuPackage,
                              discount: e.target.value,
                            })
                          }
                          placeholder="Discount"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input
                          type="text"
                          className="px-3 py-2 border rounded"
                          value={editingMenuPackage.badge || ''}
                          onChange={(e) =>
                            setEditingMenuPackage({
                              ...editingMenuPackage,
                              badge: e.target.value,
                            })
                          }
                          placeholder="Badge"
                        />
                        <input
                          type="number"
                          className="px-3 py-2 border rounded"
                          value={editingMenuPackage.order}
                          onChange={(e) =>
                            setEditingMenuPackage({
                              ...editingMenuPackage,
                              order: Number(e.target.value),
                            })
                          }
                          placeholder="Order"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={editingMenuPackage.isPublished}
                            onChange={(e) =>
                              setEditingMenuPackage({
                                ...editingMenuPackage,
                                isPublished: e.target.checked,
                              })
                            }
                          />
                          <label>Published</label>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-2">
                        <Button
                          size="sm"
                          onClick={() =>
                            editingMenuPackage &&
                            handleUpdateMenuPackage(editingMenuPackage)
                          }
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingMenuPackage(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                            {mp.category}
                          </span>
                          {mp.discount && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                              {mp.discount}
                            </span>
                          )}
                          {mp.badge && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800">
                              {mp.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold">{mp.title}</h3>
                        <p className="text-sm text-gray-600">{mp.duration}</p>
                        <ul className="mt-2 text-sm text-gray-700 list-disc ml-5">
                          {mp.features.map((f, i) => (
                            <li key={i}>{f}</li>
                          ))}
                        </ul>
                        {mp.videoDetails && mp.videoDetails.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs font-semibold text-gray-500">
                              Video:
                            </p>
                            <ul className="text-sm text-gray-700 list-disc ml-5">
                              {mp.videoDetails.map((v, i) => (
                                <li key={i}>{v}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {mp.complimentaryItems && mp.complimentaryItems.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs font-semibold text-gray-500">
                              Complimentary:
                            </p>
                            <ul className="text-sm text-gray-700 list-disc ml-5">
                              {mp.complimentaryItems.map((c, i) => (
                                <li key={i}>{c}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <p className="text-sm text-gray-800 mt-2">
                          <span className="line-through text-gray-400 mr-2">
                            ₹{mp.originalPrice}
                          </span>
                          <span className="font-semibold">₹{mp.price}</span>
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Order: {mp.order}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <span
                          className={`px-2 py-1 text-xs rounded ${
                            mp.isPublished
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {mp.isPublished ? 'Published' : 'Draft'}
                        </span>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingMenuPackage(mp)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteMenuPackage(mp.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {menuPackages.length === 0 && (
                <p className="text-sm text-gray-500">No menu packages found.</p>
              )}
            </div>
          </Card>

          {/* ⭐ REVIEWS (AFTER MENU PACKAGES) */}
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Reviews</h2>

            {/* (Optional) Add New Review UI – you can use handleCreateReview */}

            {/* List Reviews */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b pb-4">
                  {editingReview?.id === review.id ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editingReview.name}
                        onChange={(e) =>
                          setEditingReview({
                            ...editingReview,
                            name: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Name"
                      />
                      <input
                        type="text"
                        value={editingReview.platform}
                        onChange={(e) =>
                          setEditingReview({
                            ...editingReview,
                            platform: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Platform"
                      />
                      <input
                        type="text"
                        value={editingReview.yearsAgo}
                        onChange={(e) =>
                          setEditingReview({
                            ...editingReview,
                            yearsAgo: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Years ago"
                      />
                      <textarea
                        value={editingReview.text}
                        onChange={(e) =>
                          setEditingReview({
                            ...editingReview,
                            text: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded"
                        placeholder="Review text"
                        rows={3}
                      />
                      <div className="grid grid-cols-2 gap-3 items-center">
                        <input
                          type="number"
                          min={1}
                          max={5}
                          value={editingReview.rating}
                          onChange={(e) =>
                            setEditingReview({
                              ...editingReview,
                              rating: Number(e.target.value),
                            })
                          }
                          className="px-3 py-2 border rounded"
                          placeholder="Rating"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={editingReview.isPublished}
                            onChange={(e) =>
                              setEditingReview({
                                ...editingReview,
                                isPublished: e.target.checked,
                              })
                            }
                          />
                          <label>Published</label>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() =>
                            editingReview && handleUpdateReview(editingReview)
                          }
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingReview(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{review.name}</span>
                          {review.platform && (
                            <span className="text-xs text-gray-500">
                              • {review.platform}
                            </span>
                          )}
                          {review.yearsAgo && (
                            <span className="text-xs text-gray-400">
                              • {review.yearsAgo}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 whitespace-pre-wrap">
                          {review.text}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          ⭐ {review.rating} / 5
                        </p>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <span
                          className={`px-2 py-1 text-xs rounded ${
                            review.isPublished
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {review.isPublished ? 'Published' : 'Draft'}
                        </span>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingReview(review)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteReview(review.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {reviews.length === 0 && (
                <p className="text-sm text-gray-500">No reviews found.</p>
              )}
            </div>
          </Card>
        </div>

        {preview && (
          <div className="mt-6">
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">
                Preview (Published Content Only)
              </h2>
            <div className="space-y-4">
                {sections
                  .filter((s) => s.isPublished)
                  .map((section) => (
                    <div key={section.id} className="border-b pb-4">
                      <h3 className="text-2xl font-bold">{section.title}</h3>
                      <p className="text-gray-600">{section.description}</p>
                    </div>
                  ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
