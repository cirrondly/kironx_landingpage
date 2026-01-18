import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
  className?: string;
  preserveFormat?: boolean;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ 
  content, 
  className = '',
  preserveFormat = false
}) => {
  // Debug the received content
  console.log("Rendering markdown content:", content.substring(0, 100) + "...");
  
  return (
    <div className={`markdown-content ${preserveFormat ? 'whitespace-pre-wrap font-mono' : ''} ${className} text-stone-900`}>
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          // Custom heading styles
          h1: ({node, ...props}) => <h1 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
          }} {...props} />,
          
          h2: ({node, ...props}) => <h2 style={{
            fontSize: '1.2rem',
            fontWeight: 'semibold',
          }} {...props} />,
          
          ...(preserveFormat ? {
            // Customize components to preserve spacing and formatting
            pre: ({node, ...props}) => <pre style={{whiteSpace: 'pre-wrap'}} {...props} />,
            code: ({node, ...props}) => <code style={{whiteSpace: 'pre-wrap'}} {...props} />,
            p: ({node, ...props}) => <p style={{marginBottom: '1rem'}} {...props} />,
            ul: ({node, ...props}) => <ul style={{listStyleType: 'disc', marginLeft: '2rem', marginTop: '0'}} {...props} />,
          } : {})
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
