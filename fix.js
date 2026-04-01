const fs = require('fs');

const htmlFiles = ['index.html', 'sobre.html', 'planos.html', 'faq.html', 'contato.html'];

  const gsapHash = "sha384-g4NTh/Iv5PPU4xPyhEWqPcwtNXOvdaDI8LLnyYfyNZOjKJeYQyjzQ9X5275eBjpt";
  const scrollHash = "sha384-Z3REaz79l2IaAZqJsSABtTbhjgOUYyV3p90XNnAPCSHg3EMTz1fouunq9WZRtj3d";

  htmlFiles.forEach(file => {
      let content = fs.readFileSync(file, 'utf8');
      
      // 1. Remove GTM
      content = content.replace(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->\n?/g, '');
      content = content.replace(/<script>\(function\(w,d,s,l,i\){w\[l\]=w\[l\]\|\|\[\];w\[l\]\.push[\s\S]*?'GTM-XXXXXXX'\);<\/script>\n?/g, '');
      content = content.replace(/<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->\n?/g, '');
      content = content.replace(/<noscript><iframe src="https:\/\/www\.googletagmanager\.com\/ns\.html\?id=GTM-XXXXXXX".*?><\/iframe><\/noscript>\n?/g, '');
      
      // 2. target blank
      content = content.replace(/target="_blank"\s+rel="noopener noreferrer"/g, 'target="_blank"');
      content = content.replace(/target="_blank"/g, 'target="_blank" rel="noopener noreferrer"');
      
      // 3. Política de Privacidade
      content = content.replace(/<a href="#" class="(text-brand-primary underline font-bold)">Política de Privacidade<\/a>/g, '<span class="$1 cursor-pointer">Política de Privacidade</span>');

      // 4. GSAP SRI
      content = content.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/gsap\/3\.12\.5\/gsap\.min\.js"><\/script>/g, 
          `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" integrity="${gsapHash}" crossorigin="anonymous"></script>`);
          
      content = content.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/gsap\/3\.12\.5\/ScrollTrigger\.min\.js"><\/script>/g, 
          `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" integrity="${scrollHash}" crossorigin="anonymous"></script>`);
      
      fs.writeFileSync(file, content, 'utf8');
      console.log('Fixed', file);
  });

  // Update vercel.json
  const vercelConfig = {
    "cleanUrls": true,
    "trailingSlash": false,
    "headers": [
      {
        "source": "/assets/(.*)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      },
      {
        "source": "/(.*)",
        "headers": [
          { "key": "X-Frame-Options", "value": "DENY" },
          { "key": "X-Content-Type-Options", "value": "nosniff" },
          { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
          { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
          { "key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains; preload" }
        ]
      }
    ]
  };
  fs.writeFileSync('vercel.json', JSON.stringify(vercelConfig, null, 2), 'utf8');
  console.log('Fixed vercel.json');

  function stripExifSafe(imgPath) {
      if (!fs.existsSync(imgPath)) return;
      let b = fs.readFileSync(imgPath);
      if(b[0]!==0xFF || b[1]!==0xD8) return;
      if (b[2]===0xFF && b[3]===0xE1) {
          let len = (b[4]<<8)|b[5];
          let stripped = Buffer.concat([b.slice(0,2), b.slice(2 + 2 + len)]);
          fs.writeFileSync(imgPath, stripped);
          console.log('Stripped EXIF APP1 for', imgPath);
      } else {
          console.log('No EXIF APP1 found at start for', imgPath);
      }
  }

  stripExifSafe('assets/images/container-externo.jpg');
  stripExifSafe('assets/images/showroom-interno.jpg');

