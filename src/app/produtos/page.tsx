import React from 'react';
import { ProductGrid } from '@/components/sections/ProductGrid';
import { products } from '@/data/products';

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Nossos Produtos</h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Confira nossa seleção de eletrônicos importados e periféricos com tecnologia Nuvuria.
        </p>
      </div>
      
      <ProductGrid products={products} />
    </div>
  );
}
