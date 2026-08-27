import { ProductStatus } from '@prisma/client';
import { prisma } from '../lib/db';

const categoriesData = [
  {
    name: 'Exclusive 3-Piece Sets',
    slug: 'exclusive-three-piece-sets',
    image: '/mior-assets/784157771_1093768783019942_1143896173007328905_n.jpg',
  },
  {
    name: 'Ganga Festive Silk-Cotton',
    slug: 'ganga-festive-silk-cotton',
    image: '/mior-assets/786756270_1093768696353284_6177034210908239542_n.jpg',
  },
  {
    name: 'Rangriti Modal Handwork',
    slug: 'rangriti-modal-handwork',
    image: '/mior-assets/788487739_1093768726353281_166946399432655768_n.jpg',
  },
  {
    name: 'Shibori & Tie-Dye',
    slug: 'shibori-tie-dye',
    image: '/mior-assets/778569333_997141996689336_3508406905780794983_n.jpg',
  },
  {
    name: 'Handblock & Floral Cotton',
    slug: 'handblock-floral-cotton',
    image: '/mior-assets/743910108_964683783268491_831398706359650921_n.jpg',
  },
  {
    name: 'Festive & Party Boutique',
    slug: 'festive-party-boutique',
    image: '/mior-assets/739509077_959496377120565_8731712860465339459_n.jpg',
  },
];

const productsData = [
  {
    name: 'Ganga Premium Crimson Red Embroidered Silk-Cotton Suit',
    price: 2250,
    categoryIndex: 1,
    image: '/mior-assets/786756270_1093768696353284_6177034210908239542_n.jpg',
    description: 'আভিজাত্য ও ঐতিহ্যের মেলবন্ধনে তৈরি গঙ্গা (Ganga) প্রিমিয়াম সিল্ক-কটন স্যুট। আকর্ষণীয় ক্রিমসন রেড ফেব্রিকের উপর সূক্ষ্ম সুতা ও জরির কাজ, সাথে গর্জিয়াস মাল্টিকালার লেহেরিয়া স্ট্রাইপড ওড়না এবং প্রিমিয়াম কটন সালোয়ার। সারা দেশে ক্যাশ অন ডেলিভারি ও ডোরস্টেপ চেকিং সুবিধা।',
  },
  {
    name: 'Rangriti Pure Viscose Modal Olive Ochre Swarovski Suit',
    price: 1850,
    categoryIndex: 2,
    image: '/mior-assets/788487739_1093768726353281_166946399432655768_n.jpg',
    description: 'রংরীতি (Rangriti) এক্সক্লুসিভ পিওর ভিসকোস মোডাল ডিজিটাল প্রিন্ট ৩-পিস স্যুট। অলিভ ও অকার ইয়োলো শেডের উপর নজরকাড়া জ্যামিতিক নকশা এবং ফ্রন্ট ইয়োকে আসল সোয়ারভস্কি স্টোন (Swarovski Stones) ও কাটওয়ার্কের নিখুঁত ফিনিশিং। পার্টি বা উৎসবের জন্য অসাধারণ চয়েস।',
  },
  {
    name: 'Exclusive Black Kalamkari Hand-Embroidered 3-Piece Suit (D-4475)',
    price: 1650,
    categoryIndex: 0,
    image: '/mior-assets/743910108_964683783268491_831398706359650921_n.jpg',
    description: 'কোড: D-4475 | ক্লাসিক ব্ল্যাক প্রিমিয়াম সুতি কাপড়ে তৈরি এক্সক্লুসিভ কালামকারি থ্রি-পিস। কামিজের বুকে ও প্যানেলে মনোমুগ্ধকর ফ্লোরাল জাল ও কাশ্মীরি সুতার হ্যান্ড-এম্ব্রয়ডারি, সাথে ম্যাচিং অল-ওভার প্রিন্টেড সফট মলমল ওড়না এবং পিওর কটন ট্রাউজার পিস।',
  },
  {
    name: 'Sun Yellow & Cyan Shibori Tie-Dye Mirror Work 3-Piece (D-4443)',
    price: 1250,
    categoryIndex: 3,
    image: '/mior-assets/778569333_997141996689336_3508406905780794983_n.jpg',
    description: 'কোড: D-4443 | সামার ভাইব ও কালারফুল ট্র্যাডিশনাল লুকের সানশাইন ইয়েলো এবং সিয়ান ব্লু শেডের পিওর সুতি শিবোরি টাই-ডাই ৩-পিস। নেকলাইনে রিয়েল মিরর (কাঁচের কাজ) ও থ্রেডওয়ার্ক দিয়ে সাজানো। দৈনন্দিন ও ক্যাজুয়াল ব্যবহারের জন্য অসম্ভব আরামদায়ক।',
  },
  {
    name: 'Ganga Teal Green Embroidered Silk-Cotton 3-Piece Suit',
    price: 2250,
    categoryIndex: 1,
    image: '/mior-assets/739276850_959496260453910_8757147333218179909_n.jpg',
    description: 'রয়্যাল টিল গ্রিন গঙ্গা প্রিমিয়াম সিল্ক-কটন ৩-পিস সেট। কন্ট্রাস্ট লাইম গ্রিন ও গোল্ডেন জারি কাজের সমন্বয়ে গর্জিয়াস ওড়না ও নিখুঁত প্যানেল এম্ব্রয়ডারি। এলিফ্যান্ট রোড শোরুমের টপ-রেটেড ডিজাইন।',
  },
  {
    name: 'Art Collection Maroon Floral Block & Embroidered Cotton 3-Piece',
    price: 1450,
    categoryIndex: 0,
    image: '/mior-assets/784157771_1093768783019942_1143896173007328905_n.jpg',
    description: 'আর্ট কালেকশনের নিজস্ব সিগনেচার মেরুন ফ্লোরাল হ্যান্ডব্লক ও প্রিমিয়াম সুতি ৩-পিস। সফট ব্রেথেবল ফেব্রিক, ওয়াশে কালার ১০০% টেকসই। সাথে আকর্ষণীয় ব্লকপ্রিন্ট সুতি ওড়না।',
  },
  {
    name: 'Ganga Magenta Pink Embroidered Festive Suit with Leheriya Dupatta',
    price: 2250,
    categoryIndex: 1,
    image: '/mior-assets/739509077_959496377120565_8731712860465339459_n.jpg',
    description: 'ম্যাজেন্টা পিঙ্ক গঙ্গা লাক্সারি সিল্ক-কটন থ্রি-পিস সেট। গর্জিয়াস নেকলাইন জারি ওয়ার্ক এবং মাল্টিকালার লেহেরিয়া স্ট্রাইপড ডিজাইনার ওড়না। ঈদ ও যেকোনো বিয়ের অনুষ্ঠানের জন্য উপযুক্ত।',
  },
  {
    name: 'Rangriti Midnight Navy Blue Pure Viscose Modal Handwork Suit',
    price: 1850,
    categoryIndex: 2,
    image: '/mior-assets/741106277_959496210453915_1004162692898065731_n.jpg',
    description: 'রংরীতি মিডনাইট নেভি ব্লু পিওর ভিসকোস মোডাল হ্যান্ডওয়ার্ক স্যুট। ফ্লোরাল ডিজিটাল প্রিন্ট এবং ইয়োকে সূক্ষ্ম হ্যান্ডওয়ার্ক ও সোয়ারভস্কি স্টোনের নিখুঁত কারুকাজ। সফট ও সিল্কি ফিল।',
  },
];

async function main() {
  console.log('Start seeding Art Collection data...');

  // Clean up existing data
  await prisma.productVariant.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});

  // 1. Create Categories
  console.log('Creating Categories...');
  const createdCategories = [];
  for (const cat of categoriesData) {
    const category = await prisma.category.create({
      data: {
        name: cat.name,
        slug: cat.slug,
        image: cat.image,
      },
    });
    createdCategories.push(category);
    console.log(`Created category: ${category.name}`);
  }

  // 2. Create Products and Variants
  console.log('Creating Products...');
  for (let i = 0; i < productsData.length; i++) {
    const pData = productsData[i];
    const categoryId = createdCategories[pData!.categoryIndex]?.id || '';
    const imagePath = pData!.image;

    const product = await prisma.product.create({
      data: {
        name: pData!.name,
        slug: pData!.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        description: pData!.description,
        basePrice: pData!.price,
        categoryId: categoryId,
        status: ProductStatus.ACTIVE,
        isFeatured: true,
        seoTitle: `${pData!.name} — Art Collection`,
        seoDesc: `Shop ${pData!.name} exclusively from Art Collection (Elephant Road, Dhaka). Cash on Delivery nationwide Bangladesh.`,
        ogImage: imagePath,
        variants: {
          create: [
            {
              sku: `AC-2026-${i + 1}-3P`,
              size: 'Unstitched 3-Piece',
              color: 'As Pictured',
              price: pData!.price,
              stock: 30,
              images: [imagePath],
            },
            {
              sku: `AC-2026-${i + 1}-ST`,
              size: 'Semi-Stitched Suit',
              color: 'As Pictured',
              price: pData!.price + 400,
              stock: 20,
              images: [imagePath],
            },
          ],
        },
      },
    });

    console.log(`Created product: ${product.name}`);
  }

  console.log('Art Collection Seeding finished successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
