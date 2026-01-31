import React from 'react';
import { softwares } from '@/data/softwares';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Download, HardDrive } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/Motion';

export default function SoftwaresPage() {
  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <FadeIn className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Central de Downloads</h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Baixe os softwares proprietários para configurar e potencializar seus dispositivos Nuvuria.
        </p>
      </FadeIn>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {softwares.map((software) => (
          <StaggerItem key={software.id}>
            <Card className="flex flex-col h-full">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-3 bg-[#0066FF]/10 rounded-lg text-[#0066FF]">
                  <HardDrive className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{software.name}</h3>
                  <span className="text-sm text-zinc-500">Versão {software.version}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <p className="text-zinc-400">{software.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-white">Compatibilidade:</p>
                  <ul className="space-y-1">
                    {software.compatibility.map((model) => (
                      <li key={model} className="text-sm text-zinc-500 flex items-center">
                        <span className="w-1 h-1 bg-[#0066FF] rounded-full mr-2" />
                        {model}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter className="justify-between border-t border-zinc-800/50 pt-6 mt-2">
                <span className="text-sm text-zinc-500">{software.fileSize}</span>
                {software.status === 'development' ? (
                  <Button variant="outline" size="sm" disabled className="opacity-50 cursor-not-allowed bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-400">
                    <span className="mr-2">Em desenvolvimento</span>
                    <HardDrive className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button href={software.downloadUrl} variant="outline" size="sm">
                    <span className="mr-2">Baixar</span>
                    <Download className="w-4 h-4" />
                  </Button>
                )}
              </CardFooter>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
