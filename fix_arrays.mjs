import fs from 'fs';
import path from 'path';

const dir = 'src/pages/solutions';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // We need to find places where an array is closed with `]` but misses `}`.
  // The props that are arrays are: challenges, solutions, benefits, targetAudience, process, whyChooseUs, faqs, relatedServices
  // They might be single-line or multi-line.
  
  // For single-line like challenges={["a", "b"]
  content = content.replace(/\]\n(\s*(?:solutionsTitle|solutions|benefits|targetAudienceTitle|targetAudience|process|whyChooseUs|faqs|relatedServices|ctaTitle)=)/g, ']}\n$1');
  
  // For multi-line arrays that end with `]`, the next line is usually a prop like `benefits={[`
  // But wait! If we do the same regex, it catches `]` on its own line too!
  // Example: 
  //   ]
  //   benefits={
  
  fs.writeFileSync(filePath, content, 'utf8');
}

console.log('Fixed arrays!');
