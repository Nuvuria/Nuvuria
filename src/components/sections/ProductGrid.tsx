import React from 'react';
import { Product } from '@/types/data';
import { ProductCard } from '@/components/ui/ProductCard';
import { StaggerContainer, StaggerItem } from '@/components/ui/Motion';

interface ProductGridProps {
  products: Product[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <StaggerItem key={product.id}>
          <ProductCard
            id={product.id}
            name={product.name}
            image={product.image}
            description={product.description}
            mercadoLivreUrl={product.mercadoLivreUrl}
          />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
};
