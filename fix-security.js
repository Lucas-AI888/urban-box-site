const fs = require('fs');

const htmlFiles = ['index.html', 'sobre.html', 'planos.html', 'faq.html', 'contato.html'];

  const gsapHash = "sha384-g4NTh/Iv5PPU4xPyhEWqPcwtNXOvdaDI8LLnyYfyNZOjKJeYQyjzQ9X5275eBjpt";
  const scrollHash = "sha384-Z3REaz79l2IaAZqJsSABtTbhjgOUYyV3p90XNnAPCSHg3EMTz1fouunq9WZRtj3d";

  htmlFiles.forEach(file => {
      let content = fs.readFileSync(file, 'utf8');
      
      // 1. Remove GTM block <head>
      content = content.replace(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->\n?/g, '');
      content = content.replace(/<script>\(function\(w,d,s,l,i\){w\[l\]=w\[l\]\|\|\[\];w\[l\]\.push[\s\S]*?'GTM-XXXXXXX'\);<\/script>\n?/g, '');
      
      // 1. Remove GTM block <body>
      content = content.replace(/<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->\n?/g, '');
      content = content.replace(/<noscript><iframe src="https:\/\/www\.googletagmanager\.com\/ns\.html\?id=GTM-XXXXXXX".*?><\/iframe><\/noscript>\n?/g, '');
      
      // 2. target="_blank" -> rel="noopener noreferrer"
      let regex = /target="_blank"(?![\s]*rel="noopener noreferrer")/g;
      while(regex.test(content)) {
          content = content.replace(/target="_blank"/, 'target="_blank" rel="noopener noreferrer"');
      }
      
      // 3. Política de Privacidade
      content = content.replace(/<a href="#" class="(text-brand-primary underline font-bold)">Política de Privacidade<\/a>/g, '<span class="$1 cursor-pointer">Política de Privacidade</span>');

      // 4. Transform GSAP tags with SRI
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
          { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
        ]
      }
    ]
  };
  fs.writeFileSync('vercel.json', JSON.stringify(vercelConfig, null, 2), 'utf8');
  console.log('Fixed vercel.json');

  function stripExif(imgPath) {
      if (!fs.existsSync(imgPath)) return;
      let buf = fs.readFileSync(imgPath);
      let out = [];
      let i = 0;
      if(buf[0]!==0xFF || buf[1]!==0xD8) return; 
      out.push(buf[0], buf[1]);
      i=2;
      while(i<buf.length) {
        if(buf[i]===0xFF) {
          if(buf[i+1]===0xE1) { // APP1 EXIF
            let size = (buf[i+2]<<8) | buf[i+3];
            i += size + 2; 
          } else if (buf[i+1]===0xD9) { // EOI
            out.push(buf[i], buf[i+1]);
            break;
          } else { 
            let size = (buf[i+2]<<8) | buf[i+3];
            if (buf[i+1]===0x00 || size === 0) { out.push(buf[i]); i++; continue; }
            for(let j=0; j<size+2 && i+j < buf.length; j++) out.push(buf[i+j]);
            i += size + 2;
          }
        } else {
          while(i<buf.length) {
            if(buf[i]===0xFF && buf[i+1]!==0x00 && buf[i+1]>=0xD0 && buf[i+1]<=0xD7) { // RST
              out.push(buf[i], buf[i+1]); i+=2;
            } else if(buf[i]===0xFF && buf[i+1]!==0x00) { // other marker
              break; 
            } else {
              out.push(buf[i]); i++;
            }
          }
        }
      }
      fs.writeFileSync(imgPath, Buffer.from(out));
      console.log('Stripped EXIF from', imgPath);
  }

  stripExif('assets/images/container-externo.jpg');
  stripExif('assets/images/showroom-interno.jpg');
