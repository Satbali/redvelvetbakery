import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import CustomCakeStudio from './components/CustomCakeStudio'
import FeaturesBento from './components/FeaturesBento'
import InstagramSection from './components/InstagramSection'
import ReviewsSection from './components/ReviewsSection'
import LocationSection from './components/LocationSection'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import Toast from './components/Toast'

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <div className="min-h-screen grain-overlay bg-cream-100 text-cocoa-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MenuSection onSelectProduct={setSelectedProduct} />
        <CustomCakeStudio />
        <FeaturesBento />
        <InstagramSection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />

      {/* Interactive Overlays */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <CartDrawer />
      <Toast />
    </div>
  )
}
