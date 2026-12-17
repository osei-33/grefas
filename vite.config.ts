import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

const STATIC_SPA_ROUTES: Array<{ route: string; title: string; description: string }> = [
  {
    route: '/gallery',
    title: 'Photo & Video Gallery | Grefas Consult & Entertainment',
    description: 'Experience our high-energy corporate galas, behind-the-scenes film sets, and community cultural events in Nyinahin-Ashanti, Ghana.',
  },
  {
    route: '/media',
    title: 'Photo & Video Gallery | Grefas Consult & Entertainment',
    description: 'Experience our photo and video gallery showcase at Grefas Consult & Entertainment.',
  },
  {
    route: '/photos',
    title: 'Photo & Video Gallery | Grefas Consult & Entertainment',
    description: 'Browse official event and production photos at Grefas Consult & Entertainment.',
  },
  {
    route: '/videos',
    title: 'Photo & Video Gallery | Grefas Consult & Entertainment',
    description: 'Watch production reels, comedy skits, and event highlights at Grefas Consult & Entertainment.',
  },
  {
    route: '/about',
    title: 'About Us & Company History | Grefas Consult & Entertainment',
    description: 'Learn about Grefas Consult & Entertainment, our history in Nyinahin-Ashanti, our executive leadership, and community impact.',
  },
  {
    route: '/services',
    title: 'Our Services - Business Advisory & Entertainment | Grefas Consult & Entertainment',
    description: 'Explore Grefas Consult & Entertainment service offerings: corporate advisory, photography & videography, movie production, and talent recruitment.',
  },
  {
    route: '/portfolio',
    title: 'Portfolio & Creative Productions | Grefas Consult & Entertainment',
    description: 'Browse completed advisory cases, films, media campaigns, and cultural productions by Grefas Consult & Entertainment.',
  },
  {
    route: '/team',
    title: 'Our Expert Team & Advisors | Grefas Consult & Entertainment',
    description: 'Meet the experienced team of business strategists, casting directors, and producers at Grefas Consult & Entertainment.',
  },
  {
    route: '/booking',
    title: 'Book an Appointment or Consultation | Grefas Consult & Entertainment',
    description: 'Schedule an appointment with Grefas Consult & Entertainment experts in Nyinahin-Ashanti.',
  },
  {
    route: '/contact',
    title: 'Contact Us & Nyinahin Office Location | Grefas Consult & Entertainment',
    description: 'Contact Grefas Consult & Entertainment in Nyinahin-Ashanti, Ashanti Region, Ghana.',
  },
  {
    route: '/sponsorship',
    title: 'Sponsor Us & Donate - Youth & Creative Arts | Grefas Consult & Entertainment',
    description: 'Support budding young African actors, filmmakers, and creative innovators in Ghana.',
  },
  {
    route: '/work-with-us',
    title: 'Work With Us - Careers & Auditions | Grefas Consult & Entertainment',
    description: 'Explore career opportunities, audition calls, and internships at Grefas Consult & Entertainment.',
  },
  {
    route: '/my-applications',
    title: 'My Applications & Talent Portal | Grefas Consult & Entertainment',
    description: 'Check the review status of your job, audition, or talent application with Grefas Consult & Entertainment.',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy, Terms of Service & Refund Guarantees | Grefas Consult & Entertainment',
    description: 'Read the official Privacy Policy, Terms of Service, and Refund Guarantee of Grefas Consult & Entertainment.',
  },
  {
    route: '/verify-letter',
    title: 'Official Document Verification | Grefas Consult & Entertainment',
    description: 'Verify the authenticity of official letters, agreements, and team member IDs issued by Grefas Consult & Entertainment.',
  },
  {
    route: '/verify',
    title: 'Official Document Verification | Grefas Consult & Entertainment',
    description: 'Verify the authenticity of official letters, agreements, and team member IDs issued by Grefas Consult & Entertainment.',
  },
  {
    route: '/letter-verify',
    title: 'Official Document Verification | Grefas Consult & Entertainment',
    description: 'Verify the authenticity of official letters, agreements, and team member IDs issued by Grefas Consult & Entertainment.',
  },
];

function spaStaticRoutesPlugin(): Plugin {
  return {
    name: 'grefas-spa-static-routes',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;

      const baseHtml = fs.readFileSync(indexFile, 'utf-8');

      // Ensure 404.html exists as universal static fallback
      fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf-8');

      // Create clean route/index.html files with route-specific SEO tags
      for (const entry of STATIC_SPA_ROUTES) {
        const cleanRoute = entry.route.replace(/^\/+|\/+$/g, '');
        if (!cleanRoute) continue;
        const canonical = `https://grefasconsultandentertainment.com/${cleanRoute}`;
        const routeHtml = baseHtml
          .replace(/<title>.*?<\/title>/i, `<title>${entry.title}</title>`)
          .replace(/<meta\s+name="description"\s+content=".*?"/i, `<meta name="description" content="${entry.description}"`)
          .replace(/<link\s+rel="canonical"\s+href=".*?"/i, `<link rel="canonical" href="${canonical}"`)
          .replace(/<meta\s+property="og:title"\s+content=".*?"/i, `<meta property="og:title" content="${entry.title}"`)
          .replace(/<meta\s+property="og:description"\s+content=".*?"/i, `<meta property="og:description" content="${entry.description}"`)
          .replace(/<meta\s+property="og:url"\s+content=".*?"/i, `<meta property="og:url" content="${canonical}"`)
          .replace(/<meta\s+name="twitter:title"\s+content=".*?"/i, `<meta name="twitter:title" content="${entry.title}"`)
          .replace(/<meta\s+name="twitter:description"\s+content=".*?"/i, `<meta name="twitter:description" content="${entry.description}"`);

        const targetDir = path.join(distDir, cleanRoute);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');

  const vitePaystackPublicKey = env.VITE_PAYSTACK_PUBLIC_KEY || env.PAYSTACK_PUBLIC_KEY || '';
  const paystackPublicKey = env.PAYSTACK_PUBLIC_KEY || env.VITE_PAYSTACK_PUBLIC_KEY || '';
  const paystackSecretKey = env.PAYSTACK_SECRET_KEY || '';

  // Audit and log critical environment variables for deployment verification
  console.log('====================================================');
  console.log('[Vite Build Config] Critical Environment Variables Audit:');
  console.log(`  - VITE_PAYSTACK_PUBLIC_KEY: ${env.VITE_PAYSTACK_PUBLIC_KEY ? `Loaded (${env.VITE_PAYSTACK_PUBLIC_KEY.slice(0, 8)}...${env.VITE_PAYSTACK_PUBLIC_KEY.slice(-4)})` : 'NOT FOUND'}`);
  console.log(`  - PAYSTACK_PUBLIC_KEY:      ${env.PAYSTACK_PUBLIC_KEY ? `Loaded (${env.PAYSTACK_PUBLIC_KEY.slice(0, 8)}...${env.PAYSTACK_PUBLIC_KEY.slice(-4)})` : 'NOT FOUND'}`);
  console.log(`  - PAYSTACK_SECRET_KEY:      ${paystackSecretKey ? `Loaded (${paystackSecretKey.slice(0, 8)}...${paystackSecretKey.slice(-4)})` : 'NOT FOUND'}`);
  console.log(`  - Effective Client Key:     ${vitePaystackPublicKey ? `Resolved (${vitePaystackPublicKey.slice(0, 8)}...${vitePaystackPublicKey.slice(-4)})` : 'EMPTY'}`);
  console.log('====================================================');

  return {
    plugins: [react(), tailwindcss(), spaStaticRoutesPlugin()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'import.meta.env.VITE_PAYSTACK_PUBLIC_KEY': JSON.stringify(vitePaystackPublicKey),
      'process.env.PAYSTACK_PUBLIC_KEY': JSON.stringify(paystackPublicKey),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
      dedupe: [
        'react',
        'react-dom',
        'react-router',
        'react-router-dom',
        'react-helmet-async',
        'motion',
        'firebase',
        '@firebase/app',
        '@firebase/auth',
        '@firebase/component',
        '@firebase/firestore',
        '@firebase/storage'
      ],
    },
    esbuild: {
      target: 'es2022',
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'react-router',
        'react-router-dom',
        'react-helmet-async',
        'firebase/app',
        'firebase/auth',
        'firebase/firestore',
        'firebase/storage',
        '@paystack/inline-js',
        'class-variance-authority',
        'clsx',
        'date-fns',
        'jspdf',
        'lucide-react',
        'motion/react',
        'next-themes',
        'react-day-picker',
        'recharts',
        'sonner',
        'tailwind-merge'
      ],
      esbuildOptions: {
        target: 'es2022',
      },
    },
    build: {
      target: 'es2022',
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router', 'react-router-dom', 'react-helmet-async'],
            'vendor-firebase': ['firebase/app', 'firebase/auth', 'firebase/firestore', 'firebase/storage'],
            'vendor-icons': ['lucide-react'],
            'vendor-motion': ['motion/react'],
            'vendor-charts': ['recharts'],
          },
        },
      },
      chunkSizeWarningLimit: 1500,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
