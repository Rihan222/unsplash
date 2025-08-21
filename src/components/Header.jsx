import { useEffect, useState } from "react"
import axios from "axios"

const access_key = "NIO6oBJaZTDj65B3iyNSCnGr7dnh2Gjhph272TIW6kc"
const category = ['all', 'nature', 'people', 'food', 'animals', 'tech', 'travel', 'sports', 'fashion', 'music', 'art', 'cars']

function Header() {
    const [search, setSearch] = useState('all')
    const [images, setImages] = useState([])
    const [loading, setLoading] = useState(false)
    const [selectedImage, setSelectedImage] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [page, setPage] = useState(1)

    const fetchImages = async (query = search, pageNumber = 1, append = false) => {
        setLoading(true)
        try {
            const response = await axios.get(`https://api.unsplash.com/search/photos`, {
                params: {
                    query: query,
                    client_id: access_key,
                    per_page: 12,
                    page: pageNumber,
                },
            })
            if (append) {
                setImages(prev => [...prev, ...response.data.results])
            } else {
                setImages(response.data.results)
            }
        } catch (error) {
            console.error("Error fetching images:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        setPage(1)
        fetchImages(search, 1, false)
    }, [search])

    const loadMore = () => {
        const nextPage = page + 1
        setPage(nextPage)
        fetchImages(search, nextPage, true)
    }

    const handeldownload = (url) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = 'image.jpg';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold mb-6 text-center">Image Gallery</h1>

                <div className="flex flex-col gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search images..."
                            className="flex-1 px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700"
                        />
                        <button
                            onClick={() => {
                                setPage(1)
                                fetchImages(search, 1, false)
                            }}
                            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md shadow"
                        >
                            Search
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {category.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSearch(cat)}
                                className={`px-4 py-2 rounded-full border transition-colors duration-200
                                    ${search === cat
                                        ? 'bg-green-600 text-white border-green-700'
                                        : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white border-gray-300 dark:border-gray-600 hover:bg-green-100 dark:hover:bg-gray-700'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {loading && images.length === 0 ? (
                    <div className="flex justify-center items-center h-32">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-green-500 border-solid"></div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {images.map((img) => (
                                <div
                                    key={img.id}
                                    className="rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 relative"
                                >
                                    <img
                                        src={img.urls.small}
                                        alt={img.alt_description || "image"}
                                        className="w-full h-full object-cover cursor-pointer"
                                        onClick={() => {
                                            setSelectedImage(img.urls.full)
                                            setShowModal(true)
                                        }}
                                    />
                                </div>
                            ))}
                        </div>

                        {!loading && (
                            <div className="flex justify-center mt-8">
                                <button
                                    onClick={(e) => {
                                        e.preventDefault()
                                        loadMore()
                                    }}
                                    className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md shadow"
                                >
                                    Load More
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {showModal && selectedImage && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300 ease-in-out">
                    <div className="relative max-w-5xl max-h-[90vh] overflow-auto transform scale-95 opacity-0 animate-fadeZoomIn">
                        <img
                            src={selectedImage}
                            alt="Full"
                            className="rounded-lg max-h-[90vh] object-contain"
                        />
                        <div className="absolute top-2 right-2 flex gap-2">
                            <button
                                onClick={() => handeldownload(selectedImage)}
                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded font-bold transition-colors cursor-pointer"
                            >
                                Download
                            </button>
                            <button
                                onClick={() => setShowModal(false)}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded font-bold transition-colors cursor-pointer"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Header
