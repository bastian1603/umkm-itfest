"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import InputField from "../../components/forms/InputField";
import SelectField from "../../components/forms/selectField";
import TextAreaField from "../../components/forms/TextAreaField";
import SectionCard from "../../components/forms/SectionCard";
import ImageUpload from "../../components/forms/ImageUpload";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
// ==================== MAIN COMPONENT ====================
export default function AddProductForm() {
  const [category_list, set_category_list] = useState([]);
  async function get_categories () {
    const categories = await axios.get('http://localhost:5000/api/category');
    set_category_list(categories.data.result)
  }

  const [uom_list, set_uom_list] = useState([]);
  async function get_uoms () {
    const uoms = await axios.get('http://localhost:5000/api/uom');
    set_uom_list(uoms.data.result)
  }
  
  useEffect(() => {
    get_uoms();
    get_categories();
  }, []);


  async function create_product() {
    const product = await axios.post('http://localhost:5000/api/product', formData);
    console.log(product)
    console.log(product.data)
  }

  const [formData, setFormData] = useState({
    name: '',
    detail: '',
    category: -1,
    price: '',
    uom: '',
    // unit: '',
    // stock: '',
    // sku: '',
    // weight: '',
    // dimensions: {
    //   length: '',
    //   width: '',
    //   height: ''
    // }
  });

  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const units = ['pcs', 'kg', 'gram', 'liter', 'ml', 'box', 'pack'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData((prev) => ({...prev, [name]: value}));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9)
    }));
    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    if (!formData.name || !formData.category || !formData.detail || 
        !formData.price || !formData.uom) {
      alert('Please fill in all required fields');
      setIsSubmitting(false);
      return;
    }

    const submitData = new FormData();
    


    images.forEach((img, index) => {
      submitData.append(`images[${index}]`, img.file);
    });

    console.log('Form Data:', formData);
    console.log('Images:', images);

    // TODO: Integration with backend
    // try {
    //   const response = await fetch('/api/products', {
    //     method: 'POST',
    //     body: submitData
    //   });
    //   const result = await response.json();
    //   if (result.success) {
    //     // Redirect or show success message
    //   }
    // } catch (error) {
    //   console.error('Error:', error);
    // }

    setTimeout(() => {
      setIsSubmitting(false);
      alert('Product added successfully! (This is a demo)');
    }, 1500);
  };

  const handleCancel = () => {
    console.log('Cancel clicked');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
            >
              <ArrowLeft size={20} />
              <Link 
              href="/producer/product"
              >Back to Product</Link>
            </button>
            <h1 className="text-4xl font-bold text-gray-900">Add New Product</h1>
            <p className="text-gray-600 mt-2">Fill in the details to add a new product to your inventory</p>
          </div>

          <div className="space-y-6">
            {/* Basic Information */}
            <SectionCard title="Basic Information">
              <div className="space-y-4">
                <InputField
                  label="Product Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Handmade Soap"
                  required
                />

                {
                  category_list.length === 0 ? '' :                 
                  <SelectField
                  label="Category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  options={category_list}
                  placeholder="Select a category"
                  required
                />
                }

                <InputField
                  label="Price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder={"price"}
                  required
                  type="number"
                />
                
                {
                  uom_list.length === 0 ? '' :                 
                  <SelectField
                  label="UOM (Unit Of Measurement)"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  options={uom_list}
                  placeholder="Select a UOM"
                  required
                />
                }

                <TextAreaField
                  label="Detail"
                  name="detail"
                  value={formData.detail}
                  onChange={handleInputChange}
                  placeholder="Describe your product in detail..."
                  required
                />

                {/* <InputField
                  label="SKU (Stock Keeping Unit)"
                  name="sku"
                  value={formData.sku}
                  onChange={handleInputChange}
                  placeholder="e.g., SOAP-001"
                /> */}
              </div>

              <button type="button" onClick={create_product}>Create product</button>
            </SectionCard>

            {/* Pricing and Inventory */}
            <SectionCard title="Pricing & Inventory">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Price (USD) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-500">$</span>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <InputField
                  label="Stock Quantity"
                  name="stock"
                  type="number"
                  value={formData.stock}
                  onChange={handleInputChange}
                  min="0"
                  placeholder="0"
                  required
                />

                <SelectField
                  label="Unit"
                  name="unit"
                  value={formData.unit}
                  onChange={handleInputChange}
                  options={units}
                  placeholder="Select unit"
                  required
                />

                <InputField
                  label="Weight (gram)"
                  name="weight"
                  type="number"
                  value={formData.weight}
                  onChange={handleInputChange}
                  min="0"
                  placeholder="0"
                />
              </div>
            </SectionCard>

            {/* Product Images */}
            <SectionCard title="Product Images">
              <ImageUpload
                images={images}
                onUpload={handleImageUpload}
                onRemove={removeImage}
              />
            </SectionCard>

            {/* Form Actions */}
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Adding Product...' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}