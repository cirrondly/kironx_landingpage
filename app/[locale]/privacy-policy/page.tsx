import React from 'react';
import fs from 'fs';
import path from 'path';
import MarkdownRenderer from '../../../components/MarkdownRenderer';


export const metadata = {
  title: 'Privacy Policy | KironX',
  description: 'Privacy Policy for KironX application.',
};

export default function PrivacyPolicyPage() {
  // Read the file synchronously in a component that will be server-rendered
  const filePath = path.join(process.cwd(), './content/privacy-policy.md');
  let content = '';
  
  try {
    // Use readFileSync for server components
    content = fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    console.error('Error reading markdown file:', error);
    content = '# Privacy Policy\n\nContent not found.';
  }

  return (
    <div className="container mx-auto py-12 px-4 max-w-4xl flex justify-center bg-stone-300">
      <div className="w-full max-w-3xl ">
      <MarkdownRenderer content={content} className="prose prose-lg prose-blue mx-auto m-4" preserveFormat />
      </div>
    </div>
  );
}
