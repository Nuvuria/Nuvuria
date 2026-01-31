import React from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { ProductCardProps } from '@/types/components';
import { Card, CardContent, CardFooter, CardHeader } from './Card';
import { Button } from './Button';

export const ProductCard: React.FC<ProductCardProps> = ({
  name,
  image,
  description,
  mercadoLivreUrl
}) => {
  return (
    <Card className="h-full flex flex-col">
      <div className="relative aspect-video w-full bg-zinc-800">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain p-4"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardHeader>
        <h3 className="text-xl font-bold text-white">{name}</h3>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-zinc-400">{description}</p>
      </CardContent>
      <CardFooter>
        <Button
          variant="primary"
          href={mercadoLivreUrl}
          external
          className="w-full"
        >
          <span className="mr-2">Comprar no Mercado Livre</span>
          <ExternalLink className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};
