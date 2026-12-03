import { NextResponse } from 'next/server';
import { getAllSites, saveSite } from '@/lib/storage';
import { SiteData, SiteType } from '@/types/site';
import { provisionSubdomainSSL } from '@/lib/deployment/domainProvisioner';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '') || 'my-site';
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userEmail = searchParams.get('userEmail')?.toLowerCase().trim();
    let sites = await getAllSites();

    if (userEmail) {
      sites = sites.filter(
        (s) =>
          (s.userEmail && s.userEmail.toLowerCase().trim() === userEmail) ||
          (s.cvEmail && s.cvEmail.toLowerCase().trim() === userEmail) ||
          (s.contactEmail && s.contactEmail.toLowerCase().trim() === userEmail)
      );
    }

    return NextResponse.json({ sites });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      type,
      slug,
      whatsappNumber,
      bannerImageUrl,
      bannerTitle,
      bannerSubtitle,
      logoUrl,
      productName,
      productPrice,
      productImageUrl,
      productDescription,
      userEmail,
      userName,
      templateVariant,
      selectedTemplate,
      cvHeadline,
      cvLocation,
      portfolioRoleTitle,
      footerAddress,
      tuitionStandards,
      tuitionHighlight,
      singleSalePrice,
      singleRegularPrice,
      weddingCard: incomingWedding,
    } = body;

    if (!name || !whatsappNumber) {
      return NextResponse.json(
        { error: 'Site name and WhatsApp number are required' },
        { status: 400 }
      );
    }

    const validTypes: SiteType[] = [
      'cv',
      'portfolio',
      'watch_store',
      'restaurant',
      'boutique',
      'wedding_card',
      'tuition',
      'bakery',
      'salon',
      'electronics',
      'ecommerce',
      'single_product',
    ];
    const siteType: SiteType = validTypes.includes(type) ? type : 'ecommerce';

    const existingSites = await getAllSites();
    let baseSlug = (slug ? slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-') : generateSlug(name));
    let finalSlug = baseSlug;
    let counter = 1;

    while (existingSites.some((s) => s.slug === finalSlug)) {
      finalSlug = `${baseSlug}-${counter++}`;
    }

    const id = `site-${Date.now()}`;
    const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '');

    const initialBannerImage = bannerImageUrl || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1600&auto=format&fit=crop&q=80';
    const initialBannerTitle = bannerTitle || `Welcome to ${name}`;
    const initialBannerSubtitle = bannerSubtitle || 'Explore our exclusive offerings and order directly on WhatsApp with instant support.';

    const initialProdName = productName || 'Signature Collection Item';
    const initialProdPrice = productPrice || '1,499';
    const initialProdImage = productImageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80';
    const initialProdDesc = productDescription || 'Premium quality handcrafted product with instant doorstep delivery.';

    const newSite: SiteData = {
      id,
      name,
      slug: finalSlug,
      type: siteType,
      status: 'draft',
      userEmail: userEmail ? userEmail.toLowerCase().trim() : undefined,
      userName: userName || name,
      whatsappNumber: cleanPhone,
      defaultWhatsappMessage: siteType === 'cv' || siteType === 'portfolio'
        ? `Hello ${name}, I reviewed your CV/portfolio on Linkal and would like to connect!`
        : siteType === 'watch_store'
        ? `Hello ${name}, I am interested in purchasing a watch from your collection!`
        : siteType === 'restaurant'
        ? `Hello ${name}, I would like to place an order from your digital menu!`
        : siteType === 'wedding_card'
        ? 'I have received the invitation and I will be there!'
        : siteType === 'tuition'
        ? `Hello ${name}, I would like to enquire about coaching admissions and batch timings!`
        : `Hi ${name}, I saw your website and would like to place an order!`,
      logoUrl: (siteType === 'cv' || siteType === 'portfolio') ? undefined : (logoUrl || undefined),
      themeColor: siteType === 'cv' ? '#0f172a' : siteType === 'watch_store' ? '#18181b' : siteType === 'wedding_card' ? '#7f1d1d' : siteType === 'single_product' ? '#ea580c' : '#059669',
      fontFamily: 'Inter',
      bannerSlider: (siteType === 'cv' || siteType === 'wedding_card') ? [] : [
        {
          id: `slide-1`,
          imageUrl: initialBannerImage,
          title: initialBannerTitle,
          subtitle: initialBannerSubtitle,
          ctaText: 'Chat on WhatsApp',
        },
      ],
      sliderAutoRotateSeconds: 4,
      products: siteType === 'ecommerce' || siteType === 'bakery' || siteType === 'salon' || siteType === 'electronics' ? [
        {
          id: 'prod-1',
          name: initialProdName,
          price: initialProdPrice,
          currency: '₹',
          description: initialProdDesc,
          imageUrl: initialProdImage,
          badge: 'Featured',
          inStock: true,
        }
      ] : undefined,
      // Watch Business Catalog Defaults (3rd position)
      watchItems: siteType === 'watch_store' ? [
        {
          id: 'watch-1',
          brand: 'Chronos Heritage',
          model: 'Ocean Diver Pro 300M',
          price: '8,499',
          mrp: '14,999',
          dialColor: 'Midnight Black',
          caseDiameter: '41mm',
          movement: 'Automatic Self-Winding',
          waterResistance: '300m / 30 ATM',
          strapMaterial: '316L Stainless Steel Oyster',
          imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
          badge: 'Best Seller',
          inStock: true,
        },
        {
          id: 'watch-2',
          brand: 'Aethelgard Horology',
          model: 'Aviator GMT Automatic',
          price: '11,999',
          mrp: '19,999',
          dialColor: 'Sunburst Navy',
          caseDiameter: '40mm',
          movement: 'Swiss Mechanical Automatic',
          waterResistance: '100m / 10 ATM',
          strapMaterial: 'Handcrafted Italian Calf Leather',
          imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80',
          badge: 'New Arrival',
          inStock: true,
        }
      ] : undefined,
      // Pure Vegetarian Default Menu (Custom Logo + Veg Photography)
      templateVariant: templateVariant || '1',
      restaurantLoadingAnimation: siteType === 'restaurant' ? true : undefined,
      restaurantMenu: siteType === 'restaurant' ? [
        {
          id: 'dish-1',
          name: 'Royal Subz Dum Biryani',
          category: 'Rice & Biryani',
          price: '310',
          description: 'Aged fragrant basmati rice slow-cooked on dum with saffron, garden vegetables & roasted cashews.',
          imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
          isVeg: true,
          badge: 'Signature Dish',
        },
        {
          id: 'dish-2',
          name: 'Paneer Tikka Angara',
          category: 'Starters',
          price: '280',
          description: 'Fresh cottage cheese cubes marinated with spiced yogurt, herbs, and roasted peppers.',
          imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&auto=format&fit=crop&q=80',
          isVeg: true,
          badge: 'Chef Special',
        },
        {
          id: 'dish-3',
          name: 'Dal Bukhara Makhani',
          category: 'Main Course',
          price: '260',
          description: 'Whole black lentils slow-simmered with fresh churned butter and silky cream.',
          imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
          isVeg: true,
        },
        {
          id: 'dish-4',
          name: 'Garlic Butter Naan Basket',
          category: 'Tandoor Breads',
          price: '95',
          description: 'Traditional clay-oven baked flatbread brushed with roasted garlic butter.',
          imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
          isVeg: true,
        }
      ] : undefined,
      // Royal Wedding Card Defaults (10 Themes & 6 Languages)
      weddingCard: siteType === 'wedding_card' ? {
        themeId: String(incomingWedding?.themeId || selectedTemplate || '1'),
        defaultLanguage: incomingWedding?.defaultLanguage || 'en',
        groomName: incomingWedding?.groomName || 'Rohan Mehta',
        brideName: incomingWedding?.brideName || 'Aditi Sharma',
        groomParents: incomingWedding?.groomParents || 'Mrs. Sunita & Mr. Arvind Mehta',
        brideParents: incomingWedding?.brideParents || 'Mrs. Kavita & Mr. Rajesh Sharma',
        weddingDate: incomingWedding?.weddingDate || '2026-12-18',
        venueName: incomingWedding?.venueName || 'The Royal Orchid Palace',
        venueAddress: incomingWedding?.venueAddress || '123 Palace Road, Sadashivanagar, Bengaluru, Karnataka',
        venueMapUrl: incomingWedding?.venueMapUrl || `https://maps.google.com/?q=${encodeURIComponent((incomingWedding?.venueName || 'The Royal Orchid Palace') + ' ' + (incomingWedding?.venueAddress || 'Bengaluru'))}`,
        rsvpPhone: (incomingWedding?.rsvpPhone || cleanPhone).replace(/[^0-9]/g, '') || cleanPhone,
        weddingHashtag: incomingWedding?.weddingHashtag || `#${(incomingWedding?.groomName || 'Rohan').split(' ')[0]}Weds${(incomingWedding?.brideName || 'Aditi').split(' ')[0]}`,
        events: [
          { id: 'ev-1', name: 'Mehendi & Sangeet', date: 'Dec 17, 2026', time: '6:30 PM Onwards', venue: 'Royal Ballroom' },
          { id: 'ev-2', name: 'Wedding Muhurat Ceremony', date: incomingWedding?.weddingDate || 'Dec 18, 2026', time: '11:00 AM', venue: incomingWedding?.venueName || 'Heritage Mandap' },
          { id: 'ev-3', name: 'Grand Reception Feast', date: incomingWedding?.weddingDate || 'Dec 18, 2026', time: '7:30 PM', venue: 'Palace Gardens' }
        ]
      } : undefined,
      // Tuition & Coaching Academy Defaults
      tuition: siteType === 'tuition' ? {
        academyName: name,
        tagline: 'Excellence in Academics & Competitive Exam Foundation',
        standardsCovered: tuitionStandards || 'Class 8th to 12th • CBSE / ICSE / State Board • NEET & JEE',
        admissionHelpline: cleanPhone,
        resultsHighlight: tuitionHighlight || '98.6% Top Score in 2024 Boards • 45+ NEET / JEE Selections',
        batches: [
          { id: 'b-1', className: 'Class 10th Board Mastery', subjects: 'Mathematics, Science & English', timing: 'Mon - Fri: 5:00 PM - 7:00 PM', monthlyFee: '2,500', annualFee: '26,000' },
          { id: 'b-2', className: 'Class 11th - 12th Science (PCM/B)', subjects: 'Physics, Chemistry, Maths & Biology', timing: 'Daily: 7:00 AM - 10:00 AM', monthlyFee: '4,000', annualFee: '42,000' }
        ]
      } : undefined,
      portfolioRoleTitle: siteType === 'portfolio' ? (portfolioRoleTitle || 'Full-Stack Developer & UI/UX Designer') : undefined,
      footerAddress: footerAddress || undefined,
      // Boutique Fashion Collection Defaults
      boutiqueLookbook: siteType === 'boutique' ? [
        {
          id: 'btq-1',
          name: 'Handcrafted Chanderi Silk Saree',
          price: '3,899',
          currency: '₹',
          description: 'Pure Chanderi silk with antique gold zari border and handcrafted motifs.',
          imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80',
          badge: 'Bridal Collection',
          inStock: true,
        },
        {
          id: 'btq-2',
          name: 'Royal Velvet Embroidered Anarkali',
          price: '4,999',
          currency: '₹',
          description: 'Deep crimson velvet with intricate zardozi hand embroidery and matching dupatta.',
          imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80',
          badge: 'Limited Edition',
          inStock: true,
        }
      ] : undefined,
      // Clean generic ATS CV fields for portfolios (NO Harvard / executive fallbacks)
      cvTitle: name || 'XYZ',
      cvHeadline: cvHeadline || 'Professional Title',
      cvLocation: cvLocation || 'City, Country',
      cvEmail: userEmail || '',
      cvPhone: cleanPhone,
      cvLinkedin: '',
      cvLinkedinClickable: true,
      cvGithub: '',
      cvGithubClickable: true,
      cvWebsite: `https://${finalSlug}.linkal.in`,
      cvWebsiteClickable: true,
      cvSummary: 'A brief professional summary highlighting key strengths, background, and career accomplishments.',
      cvExperiences: (siteType === 'cv' || siteType === 'portfolio') ? [
        {
          id: 'exp-1',
          company: 'Company ABC',
          role: 'Role / Position',
          period: '2022 — Present',
          location: 'City, Country',
          description: 'Key responsibilities, accomplishments, and quantifiable impact.',
          companyUrl: '',
          isCompanyUrlClickable: true,
        }
      ] : undefined,
      cvEducations: (siteType === 'cv' || siteType === 'portfolio') ? [
        {
          id: 'edu-1',
          institution: 'University / Institute Name',
          degree: 'Degree / Course Name',
          year: '2018 — 2022',
          honors: ''
        }
      ] : undefined,
      cvSkills: (siteType === 'cv' || siteType === 'portfolio') ? [
        'Skill 1',
        'Skill 2',
        'Skill 3',
        'Project Planning',
        'Communication'
      ] : undefined,
      cvProjects: (siteType === 'cv' || siteType === 'portfolio') ? [
        {
          id: 'proj-1',
          title: 'Project Title Alpha',
          description: 'Designed and implemented end-to-end functionality to meet client objectives.',
          link: `https://${finalSlug}.linkal.in`,
          isLinkClickable: true,
          techStack: 'Tools & Technologies'
        }
      ] : undefined,
      cvCertifications: (siteType === 'cv' || siteType === 'portfolio') ? [
        {
          id: 'cert-1',
          name: 'Certification Title',
          issuer: 'Issuing Organization',
          year: '2024',
          url: '',
          isUrlClickable: true,
        }
      ] : undefined,
      cvCustomCategories: siteType === 'cv' ? [
        {
          id: 'cat-languages',
          name: 'Languages',
          visible: true,
          items: [
            { id: 'lang-1', title: 'English', subtitle: 'Professional Working Proficiency' },
            { id: 'lang-2', title: 'Hindi', subtitle: 'Native / Bilingual Proficiency' }
          ]
        }
      ] : undefined,
      // CV Display Toggles & Format Defaults
      cvShowSummary: true,
      cvShowExperience: true,
      cvShowEducation: true,
      cvShowSkills: true,
      cvShowProjects: true,
      cvShowCertifications: true,
      cvFormat: (siteType === 'cv' && selectedTemplate ? selectedTemplate : 'cobalt-architect') as any,
      singleProduct: siteType === 'single_product' ? {
        productName: productName || name,
        tagline: initialBannerSubtitle || 'Engineered for Performance & Everyday Excellence',
        regularPrice: singleRegularPrice || '3,999',
        salePrice: singleSalePrice || initialProdPrice || '2,499',
        currency: '₹',
        description: initialProdDesc || 'Designed with precision engineering and world-class craftsmanship.',
        images: [initialProdImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'],
        features: ['Premium Grade Finish', '1 Year Replacement Guarantee', 'Fast Priority Dispatch'],
        specifications: [{ label: 'Condition', value: 'Brand New In Box' }]
      } : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const saved = await saveSite(newSite);

    // Automatically provision live Vercel domain routing & SSL certificate
    provisionSubdomainSSL(saved.slug).catch(() => {});

    // Link user WhatsApp phone to their registered account in Supabase
    if (userEmail && cleanPhone) {
      try {
        await supabaseAdmin
          .from('users')
          .update({ phone_number: cleanPhone })
          .eq('email', userEmail.toLowerCase().trim());
      } catch (uErr) {
        console.warn('[Site Create User Phone Sync]', uErr);
      }
    }

    // Notify Founder Admin of new site or CV initialized (Dual-Write: Supabase DB + Push Notification)
    try {
      const TYPE_LABELS: Record<string, string> = {
        cv: 'Free Executive CV Website',
        portfolio: 'Personal Portfolio Website',
        wedding_card: 'Royal Wedding Card Invitation',
        restaurant: 'Hotel & Restaurant Digital Menu',
        watch_store: 'Luxury Watch Store',
        ecommerce: 'Online E-Commerce Store',
        boutique: 'Fashion Boutique Store',
        tuition: 'Tuition & Coaching Academy',
        salon: 'Salon & Spa Studio',
        bakery: 'Bakery & Cake Shop',
        electronics: 'Electronics & Gadget Store',
        single_product: 'Single Product Landing Page',
      };
      const siteTypeLabel = TYPE_LABELS[saved.type] || 'New Website';
      const creatorName = userName || saved.cvTitle || saved.name || 'Site Owner';
      const creatorEmail = userEmail || saved.cvEmail || 'Not provided';
      const notifTitle = `🚀 New Website Created: ${siteTypeLabel}`;
      const notifBody = `Name: ${creatorName}\nEmail: ${creatorEmail}\nWebsite Type: ${siteTypeLabel}\nLive URL: https://${saved.slug}.linkal.in\nWhatsApp: ${whatsappNumber}`;

      const notifId = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

      // 1. Direct Supabase Insert
      try {
        await supabaseAdmin.from('admin_notifications').insert({
          id: notifId,
          event_type: 'new_site',
          title: notifTitle,
          body: notifBody,
          user_name: creatorName,
          user_phone: whatsappNumber || '',
          user_email: creatorEmail,
          site_slug: saved.slug,
          is_read: false,
          created_at: new Date().toISOString(),
        });
      } catch (dbErr) {
        console.warn('[Admin Notif Site Supabase Insert]', dbErr);
      }

      // 2. Dispatch to Admin Push API (passes same id so no duplicate row is created)
      await fetch('https://admin.linkal.in/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(6000),
        body: JSON.stringify({
          id: notifId,
          eventType: 'new_site',
          siteTypeLabel,
          title: notifTitle,
          body: notifBody,
          userName: creatorName,
          siteSlug: saved.slug,
          userPhone: whatsappNumber,
          userEmail: creatorEmail,
        }),
      });
    } catch (e) {}

    return NextResponse.json({ site: saved }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
