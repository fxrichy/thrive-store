import { useState, useRef, useCallback } from 'react'
import { Camera, X, Upload, Loader2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'

const ImageSearch = ({ isOpen, onClose }) => {
  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState([])
  const [uploadedImage, setUploadedImage] = useState(null)
  const fileInputRef = useRef(null)
  const canvasRef = useRef(null)

  const handleFile = useCallback(async (file) => {
    if (!file || !file.type.startsWith('image/')) return
    
    setIsAnalyzing(true)
    
    // Create image preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage(e.target.result)
    }
    reader.readAsDataURL(file)
    
    // Simulate "AI analysis" with realistic delay
    // In production, this would call an actual image recognition API
    setTimeout(() => {
      // Get dominant color from image for matching
      const img = new Image()
      img.onload = () => {
        const canvas = canvasRef.current
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0)
        
        // Sample center pixels for dominant color
        const imageData = ctx.getImageData(
          canvas.width * 0.2, 
          canvas.height * 0.2, 
          canvas.width * 0.6, 
          canvas.height * 0.6
        )
        
        let r = 0, g = 0, b = 0
        for (let i = 0; i < imageData.data.length; i += 4) {
          r += imageData.data[i]
          g += imageData.data[i + 1]
          b += imageData.data[i + 2]
        }
        
        const pixels = imageData.data.length / 4
        r = Math.round(r / pixels)
        g = Math.round(g / pixels)
        b = Math.round(b / pixels)
        
        // Match to nearest product category/color
        const matched = matchProductsByColor(r, g, b)
        setResults(matched)
        setIsAnalyzing(false)
      }
      img.src = URL.createObjectURL(file)
    }, 1500) // Realistic analysis time
  }, [])

  const matchProductsByColor = (r, g, b) => {
    // Define color ranges and match to products
    const hue = rgbToHue(r, g, b)
    
    let matched = []
    
    // Match by hue ranges
    if (hue >= 0 && hue < 20 || hue >= 340) {
      // Red/Pink range
      matched = products.filter(p => 
        p.colors.some(c => ['Red', 'Pink', 'Burgundy'].includes(c))
      )
    } else if (hue >= 20 && hue < 50) {
      // Orange/Brown
      matched = products.filter(p => 
        p.colors.some(c => ['Brown', 'Cognac', 'Mocha', 'Terracotta'].includes(c))
      )
    } else if (hue >= 50 && hue < 80) {
      // Yellow/Gold
      matched = products.filter(p => 
        p.colors.some(c => ['Cream', 'Oatmeal', 'Bone'].includes(c))
      )
    } else if (hue >= 80 && hue < 160) {
      // Green
      matched = products.filter(p => 
        p.colors.some(c => ['Sage', 'Olive', 'Green'].includes(c))
      )
    } else if (hue >= 160 && hue < 200) {
      // Cyan/Blue
      matched = products.filter(p => 
        p.colors.some(c => ['Navy', 'Blue', 'Cyan'].includes(c))
      )
    } else if (hue >= 200 && hue < 260) {
      // Purple/Indigo
      matched = products.filter(p => 
        p.colors.some(c => ['Indigo', 'Purple', 'Lavender'].includes(c))
      )
    } else if (hue >= 260 && hue < 340) {
      // Pink/Magenta
      matched = products.filter(p => 
        p.colors.some(c => ['Pink', 'Rose'].includes(c))
      )
    }
    
    // Fallback: if very dark, match blacks/charcoals
    const brightness = (r + g + b) / 3
    if (brightness < 60) {
      matched = products.filter(p => 
        p.colors.some(c => ['Black', 'Charcoal', 'Navy', 'Washed Black'].includes(c))
      )
    } else if (brightness > 200) {
      matched = products.filter(p => 
        p.colors.some(c => ['White', 'Cream', 'Natural', 'Bone'].includes(c))
      )
    }
    
    // If no matches, return trending
    if (matched.length === 0) {
      matched = products.filter(p => p.trending)
    }
    
    return matched.slice(0, 8)
  }

  const rgbToHue = (r, g, b) => {
    r /= 255; g /= 255; b /= 255
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0
    
    if (max !== min) {
      if (max === r) h = (g - b) / (max - min)
      else if (max === g) h = 2 + (b - r) / (max - min)
      else h = 4 + (r - g) / (max - min)
    }
    
    h *= 60
    if (h < 0) h += 360
    return h
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    handleFile(file)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-white">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <h2 className="text-sm font-bold text-gray-900">Search by Image</h2>
        <button onClick={onClose} className="p-1">
          <X size={20} className="text-gray-600" />
        </button>
      </div>

      <div className="p-4">
        {!uploadedImage && !results.length && (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              isDragging 
                ? 'border-gray-900 bg-gray-50' 
                : 'border-gray-300 bg-white'
            }`}
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera size={28} className="text-gray-400" />
            </div>
            <p className="text-sm font-medium text-gray-800 mb-1">Drop an image here</p>
            <p className="text-xs text-gray-400 mb-4">or click to upload from your device</p>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
            />
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-5 py-2.5 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center gap-2 mx-auto"
            >
              <Upload size={14} />
              Choose Image
            </button>
          </div>
        )}

        {isAnalyzing && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Loader2 size={28} className="text-gray-600 animate-spin" />
            </div>
            <p className="text-sm font-medium text-gray-800">Analyzing image...</p>
            <p className="text-xs text-gray-400 mt-1">Finding similar styles</p>
          </div>
        )}

        {uploadedImage && !isAnalyzing && (
          <div className="mb-6">
            <p className="text-xs text-gray-500 mb-2">Your image:</p>
            <div className="relative inline-block">
              <img 
                src={uploadedImage} 
                alt="Uploaded" 
                className="w-32 h-32 object-cover rounded-lg"
              />
              <button
                onClick={() => {
                  setUploadedImage(null)
                  setResults([])
                }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center"
              >
                <X size={12} className="text-white" />
              </button>
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div>
            <p className="text-sm font-bold text-gray-900 mb-3">
              We found {results.length} similar items
            </p>
            
            <div className="grid grid-cols-2 gap-x-2 gap-y-3">
              {results.map(product => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="block"
                >
                  <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 mb-1.5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-xs font-medium text-gray-800">{product.name}</p>
                  <p className="text-sm font-bold text-gray-900 mt-0.5">
                    £{product.discount 
                      ? ((product.price * (100 - product.discount)) / 100).toFixed(2)
                      : product.price.toFixed(2)}
                  </p>
                </Link>
              ))}
            </div>
            
            <button
              onClick={() => {
                setUploadedImage(null)
                setResults([])
              }}
              className="mt-4 w-full py-3 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg"
            >
              Search Another Image
            </button>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}

export default ImageSearch
