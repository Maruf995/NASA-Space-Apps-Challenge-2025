import { ReactNode, useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card } from './Card';

interface TimelineItemProps {
  icon: ReactNode;
  title: string;
  description: string;
  detailedDescription?: string;
  imageUrl?: string;
  keyPoints?: string[];
  duration?: string;
  isActive?: boolean;
  isCompleted?: boolean;
  step: number;
}

export function TimelineItem({ 
  icon, 
  title, 
  description, 
  detailedDescription,
  imageUrl,
  keyPoints,
  duration,
  isActive = false, 
  isCompleted = false, 
  step 
}: TimelineItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative flex items-start group">
      {/* Timeline line */}
      <div className="absolute left-6 top-12 w-0.5 h-32 bg-gradient-to-b from-border to-transparent"></div>
      
      {/* Timeline dot */}
      <div className={`
        relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300
        ${isActive ? 'bg-primary border-primary text-primary-foreground' : 
          isCompleted ? 'bg-primary/20 border-primary text-primary' : 
          'bg-card border-border text-muted-foreground'}
        ${isActive || isCompleted ? 'shadow-lg shadow-primary/20' : ''}
      `}>
        {isCompleted ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        ) : (
          icon
        )}
      </div>
      
      {/* Content */}
      <div className="ml-6 pb-12 flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
            Этап {step}
          </span>
          {duration && (
            <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
              {duration}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between mb-2">
          <h3 className={`transition-colors duration-300 ${isActive ? 'text-primary' : ''}`}>
            {title}
          </h3>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded hover:bg-muted transition-colors"
          >
            <svg 
              className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        
        <p className="text-muted-foreground leading-relaxed mb-4">
          {description}
        </p>

        {/* Expanded content */}
        {isExpanded && (
          <Card className="mt-4 p-4 bg-muted/20 border-primary/20">
            {imageUrl && (
              <div className="mb-4">
                <ImageWithFallback
                  src={imageUrl}
                  alt={title}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            )}
            
            {detailedDescription && (
              <div className="mb-4">
                <h4 className="font-medium mb-2">Подробное описание</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {detailedDescription}
                </p>
              </div>
            )}

            {keyPoints && keyPoints.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Ключевые моменты</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}