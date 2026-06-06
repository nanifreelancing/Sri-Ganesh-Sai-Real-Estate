import fs from 'fs';
import https from 'https';
import path from 'path';

const images = [
  { name: 'prop-1.jpg', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80' },
  { name: 'prop-2.jpg', url: 'https://images.unsplash.com/photo-1534080183040-cb64c39050d2?auto=format&fit=crop&w=800&q=80' },
  { name: 'prop-3.jpg', url: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=800&q=80' },
  { name: 'prop-4.jpg', url: 'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=800&q=80' },
  { name: 'prop-5.jpg', url: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=800&q=80' },
  { name: 'prop-6.jpg', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80' },
  { name: 'prop-7.jpg', url: 'https://images.unsplash.com/photo-1565012586071-857c793ffceb?auto=format&fit=crop&w=800&q=80' },
  { name: 'prop-8.jpg', url: 'https://images.unsplash.com/photo-1596489370830-ec3975878d6b?auto=format&fit=crop&w=800&q=80' },
  { name: 'hero-bg.jpg', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1920&auto=format&fit=crop' },
  { name: 'why-us.jpg', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1080&auto=format&fit=crop' }
];

const dir = './public/assets/images';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

images.forEach(img => {
  const filePath = path.join(dir, img.name);
  const file = fs.createWriteStream(filePath);
  https.get(img.url, function(response) {
    response.pipe(file);
    file.on('finish', function() {
      file.close();  
      console.log(`Downloaded ${img.name}`);
    });
  }).on('error', function(err) {
    fs.unlink(filePath, () => {});
    console.error(`Error downloading ${img.name}: ${err.message}`);
  });
});
