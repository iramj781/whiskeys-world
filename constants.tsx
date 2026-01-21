import { Guide } from './types';

export const WHISKEY_BIO = {
  name: "Whiskey",
  breed: "Persian (White)",
  age: "7 years",
  gender: "Male",
  personality: "Shy, calm, gentle",
  location: "Lahore, Pakistan",
  // Primary brand image (The majestic white close-up)
  avatar: "/whiskey-majestic.jpg"
};

export const WHISKEY_GALLERY = [
  { url: "/whiskey-majestic.jpg", alt: "Majestic close-up of Whiskey the White Persian cat", caption: "Whiskey's royal portrait." },
  { url: "/whiskey-sweater.jpg", alt: "Whiskey wearing a brown knitted sweater", caption: "Lahore winters call for cozy knits." },
  { url: "/whiskey-up.jpg", alt: "Whiskey looking up with golden eyes", caption: "Always curious, always gentle." },
  { url: "/whiskey-lifestyle.jpg", alt: "Whiskey sitting by a teal lamp", caption: "A quiet moment in his favorite corner." },
  { url: "/ginger-friend.jpg", alt: "Ginger Persian cat resting on a colorful rug", caption: "Whiskey's best friend, Ginger, enjoying a nap." },
];

export const GUIDES: Guide[] = [
  {
    id: "1",
    title: "The Ultimate Persian Cat Care Guide (Pillar)",
    slug: "persian-cat-care-guide",
    summary: "Everything you need to know about living with and loving a Persian cat.",
    category: "General Care",
    content: `
      <h2>The Majestic Persian: An Overview</h2>
      <p>Persian cats are one of the oldest and most popular cat breeds globally. Known for their luxurious coats and sweet, gentle temperaments, they require a specific type of care that differs significantly from short-haired breeds. Based on my 7 years living with Whiskey in the warm climate of Lahore, I've compiled this definitive guide.</p>
      
      <h3>Physical Characteristics</h3>
      <p>The Persian's hallmark is its long, flowing coat and "pansy-like" face. This flat-faced (brachycephalic) feature means they are prone to respiratory issues and eye drainage. Keeping them in a temperature-controlled environment is non-negotiable, especially in cities like Lahore where summers can be brutal.</p>
      
      <h3>Daily Routine</h3>
      <p>Consistency is key for a Persian. They thrive on routine. A typical day for Whiskey includes a morning grooming session, high-quality wet food, and plenty of quiet spaces for naps.</p>
      
      <div class="bg-amber-50 p-4 border-l-4 border-amber-400 my-6">
        <strong>Affiliate Recommendation:</strong> Looking for the best brush? We recommend the <em>Groomer's Choice Undercoat Rake</em>. [Placeholder Link]
      </div>
    `,
    faqs: [
      { question: "Are Persian cats high maintenance?", answer: "Yes, they require daily grooming and environmental monitoring." },
      { question: "How long do Persian cats live?", answer: "Typically 12-15 years with proper care." }
    ]
  },
  {
    id: "2",
    title: "Best Food for Persian Cats: Nutritional Requirements",
    slug: "best-food-for-persian-cats",
    summary: "Discover the best diet for coat health and urinary tract support.",
    category: "Nutrition",
    content: `
      <h2>Feeding Your Persian for a Shiny Coat</h2>
      <p>Nutrition directly impacts the silkiness of a Persian's fur. Because Persians are less active than many breeds, they are prone to obesity. A balance of high-protein wet food and high-fiber dry kibble works best for Whiskey.</p>
      
      <h3>Key Ingredients to Look For</h3>
      <p>Omega-3 and Omega-6 fatty acids are crucial. We also look for food with "hairball control" formulas, as Persians swallow a lot of fur during grooming.</p>
      
      <div class="bg-gray-100 p-6 rounded-lg my-6">
        <h4 class="font-bold mb-2">AdSense Placeholder</h4>
        <p class="text-sm text-gray-500 italic text-center">In-feed advertisement will appear here.</p>
      </div>
      <div class="bg-amber-50 p-4 border-l-4 border-amber-400 my-6">
        <strong>Affiliate Recommendation:</strong> Royal Canin Persian Adult Dry Food is our top choice. [Placeholder Link]
      </div>
    `,
    faqs: [
      { question: "Can Persian cats eat milk?", answer: "Most adult cats are lactose intolerant; avoid dairy." }
    ]
  },
  {
    id: "3",
    title: "10 Foods That Are Toxic for Cats",
    slug: "toxic-foods-for-cats",
    summary: "A must-read for every cat parent to prevent emergencies.",
    category: "Safety",
    content: `
      <h2>Keep These Out of Reach</h2>
      <p>Many household items are lethal to cats. Chocolate, caffeine, and alcohol are obvious, but did you know that onions, garlic, and even grapes can cause organ failure?</p>
      <ul>
        <li><strong>Onions & Garlic:</strong> Cause oxidative damage to red blood cells.</li>
        <li><strong>Xylitol:</strong> Found in sugar-free gum, causes rapid insulin release.</li>
        <li><strong>Lilies:</strong> Even the pollen of a lily can cause kidney failure in Persian cats.</li>
      </ul>
    `,
    faqs: [
      { question: "Is chocolate really that bad?", answer: "Yes, it contains theobromine which is toxic to the feline heart and nervous system." }
    ]
  },
  {
    id: "4",
    title: "Professional Grooming Guide for Persian Cats",
    slug: "persian-grooming-guide",
    summary: "Step-by-step instructions for maintaining that glorious mane.",
    category: "Grooming",
    content: `
      <h2>The Daily Brush: A Bonding Experience</h2>
      <p>Grooming isn't just about vanity; it's about health. Mats can become so tight they pull the skin and cause infections. Whiskey gets brushed twice a day
once in the morning and once before bed.</p>
      <h3>Tools of the Trade</h3>
      <p>You need a metal comb, a slicker brush, and safety scissors for small knots. Never use regular scissors near a cat's skin!</p>
    `,
    faqs: [
      { question: "How often should I bathe my Persian?", answer: "Every 4-6 weeks is usually sufficient if daily brushing is maintained." }
    ]
  },
  {
    id: "5",
    title: "Perfect Feeding Schedule by Age",
    slug: "feeding-schedule-guide",
    summary: "From kittenhood to senior years: how much and when to feed.",
    category: "Nutrition",
    content: `
      <h2>Consistency is Comfort</h2>
      <p>Whiskey, being 7, is in his prime adult years. He eats two main meals: 8 AM and 8 PM, with a small snack in the afternoon. Kittens require 4-5 small meals per day to fuel their growth.</p>
    `,
    faqs: [
      { question: "Should I leave food out all day?", answer: "Free-feeding often leads to obesity in Persians; scheduled meals are better." }
    ]
  },
  {
    id: "6",
    title: "Essential Indoor Cat Care Tips",
    slug: "indoor-cat-care",
    summary: "Keeping your indoor Persian mentally and physically stimulated.",
    category: "Environment",
    content: `
      <h2>The Great Indoors</h2>
      <p>Persians should never be outdoor cats. Their docile nature and slow movements make them targets for predators and accidents. However, indoor cats need enrichment.</p>
      <h3>Vertical Space</h3>
      <p>Even though Whiskey is calm, he loves his cat tree. It gives him a sense of security and a vantage point over his Lahore home.</p>
    `,
    faqs: [
      { question: "Do indoor cats need vaccines?", answer: "Yes, many viruses can be brought in on shoes or clothes." }
    ]
  },
  {
    id: "7",
    title: "How to Care for a Shy Cat",
    slug: "shy-cat-care",
    summary: "Understanding the gentle, quiet personality of cats like Whiskey.",
    category: "Behavior",
    content: `
      <h2>Winning Their Trust</h2>
      <p>Whiskey is a shy boy. When we first brought him home in Lahore, he hid under the sofa for three days. The key to a shy cat's heart is patience and "slow blinking."</p>
      <h3>Safe Zones</h3>
      <p>Create a sanctuary room where the cat feels totally safe. Don't force interaction; let them come to you.</p>
    `,
    faqs: [
      { question: "How do I know if my cat is happy?", answer: "Purring, slow blinking, and showing their belly are all signs of trust." }
    ]
  },
  {
    id: "8",
    title: "Common Health Issues in Persian Cats",
    slug: "persian-health-issues",
    summary: "Genetic predispositions and what to watch for.",
    category: "Health",
    content: `
      <h2>Knowledge is Prevention</h2>
      <p>Persian cats are genetically predisposed to Polycystic Kidney Disease (PKD) and Hypertrophic Cardiomyopathy (HCM). Regular vet check-ups are essential.</p>
      <h3>Respiratory Concerns</h3>
      <p>Due to their shortened faces, keep an eye on heavy breathing or excessive snoring, especially in the Pakistan heat.</p>
    `,
    faqs: [
      { question: "What is PKD?", answer: "Polycystic Kidney Disease, a genetic condition where cysts form on the kidneys." }
    ]
  },
  {
    id: "9",
    title: "Cat Eye Cleaning Guide: The Persian Way",
    slug: "eye-cleaning-guide",
    summary: "Preventing staining and infection in flat-faced breeds.",
    category: "Grooming",
    content: `
      <h2>Why They Tear</h2>
      <p>The structure of the Persian face means tear ducts are often slightly kinked. This leads to overflow, which can stain white fur like Whiskey's. Daily cleaning is a must.</p>
      <h3>The Technique</h3>
      <p>Use a warm, damp cotton ball or specialized feline eye wipes. Wipe away from the eye gently.</p>
    `,
    faqs: [
      { question: "Is brownish discharge normal?", answer: "Minor clear or slightly brown staining is normal for Persians, but green/yellow indicates infection." }
    ]
  },
  {
    id: "10",
    title: "Emergency Signs Every Owner Should Know",
    slug: "emergency-signs-cats",
    summary: "When to stop reading and call the vet immediately.",
    category: "Health",
    content: `
      <h2>Red Alerts</h2>
      <p>Cats are masters at hiding pain. If you see any of these signs, seek veterinary care immediately in Lahore or your local city:</p>
      <ul>
        <li>Difficulty breathing / Panting</li>
        <li>Inability to urinate (especially males)</li>
        <li>Sudden paralysis of hind legs</li>
        <li>Ingestion of toxic plants or chemicals</li>
      </ul>
    `,
    faqs: [
      { question: "Is panting normal for cats?", answer: "No, panting in cats is usually a sign of severe distress or overheating." }
    ]
  }
];
