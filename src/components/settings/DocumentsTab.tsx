
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DocumentList } from './DocumentList';
import { FileText } from 'lucide-react';

interface DocumentsTabProps {
  documents?: {name: string, file?: File, type: string, date: string, url: string}[];
  setDocuments?: React.Dispatch<React.SetStateAction<{name: string, file?: File, type: string, date: string, url: string}[]>>;
}

export const DocumentsTab: React.FC<DocumentsTabProps> = ({ documents: externalDocuments, setDocuments: externalSetDocuments }) => {
  // Use internal state if no props are provided
  const [internalDocuments, setInternalDocuments] = useState<{name: string, file?: File, type: string, date: string, url: string}[]>([]);
  
  // Use either the props or the internal state
  const documents = externalDocuments || internalDocuments;
  const setDocuments = externalSetDocuments || setInternalDocuments;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-terracotta" />
          Building Documents
        </CardTitle>
        <CardDescription>
          Upload and manage important community documents
        </CardDescription>
      </CardHeader>
      <CardContent>
        <DocumentList documents={documents} setDocuments={setDocuments} />
      </CardContent>
    </Card>
  );
};
