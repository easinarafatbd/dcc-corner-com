const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  images: [{ type: String, required: true }],
  brand: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  description: { type: String, required: true },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  price: { type: Number, required: true },
  discountPrice: { type: Number, default: 0 },
  discountPercent: { type: Number, default: 0 },
  countInStock: { type: Number, required: true, default: 0 },
  sku: { type: String },
  subcategory: { type: String },
  weight: { type: String },
  unit: { type: String },
  origin: { type: String },
  tags: [{ type: String }],
  shortDescription: { type: String },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

async function insertDavidoff() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to DB');

  const coffeeCategory = await mongoose.connection.db.collection('categories').findOne({ slug: 'coffee' });
  if (!coffeeCategory) {
    console.error('Coffee category not found');
    process.exit(1);
  }
  const categoryId = coffeeCategory._id;

  const davidoffProducts = [
    {
      name: 'Davidoff Crema Intense Instant Coffee 100g',
      slug: 'davidoff-crema-intense-instant-coffee-100g',
      brand: 'Davidoff',
      category: categoryId,
      subcategory: 'Instant Coffee',
      images: ['/uploads/davidoff-crema-intense-100g.png'],
      price: 1150,
      discountPrice: 1000,
      discountPercent: 13,
      countInStock: 50,
      sku: 'DAV-CREMA-100G',
      weight: '100g',
      unit: 'Glass Jar',
      origin: 'Germany / Switzerland',
      isFeatured: true,
      rating: 4.9,
      numReviews: 18,
      shortDescription: '100% authentic imported Davidoff Crema Intense instant coffee (100g). Rich, full-bodied Arabica blend crowned with a velvety, luxurious golden crema for an exquisite coffee experience.',
      description: `<p><strong>Davidoff Crema Intense Instant Coffee 100g</strong> combines the intensity of a classic full-bodied roast with the delicate roundness of a smooth, velvety crema. Crafted by Davidoff coffee sommeliers from selected 100% premium Arabica beans, this masterpiece delivers a truly harmonious and indulgent coffee moment.</p>

<h3>Key Features:</h3>
<ul>
  <li><strong>Premium Velvet Crema:</strong> Specially roasted to yield a rich, dense golden crema with every cup.</li>
  <li><strong>100% Arabica Selection:</strong> Sourced from the world's most renowned high-altitude coffee growing regions.</li>
  <li><strong>Harmonious & Rounded Profile:</strong> Balanced intensity with lingering aromatic depth and chocolatey undertones.</li>
  <li><strong>Convenient Glass Jar:</strong> Sealed in an elegant 100g glass jar to preserve aroma, aroma-protection cap included.</li>
  <li><strong>100% Authentic Import:</strong> Direct international import with guarantee of freshness and original seal.</li>
</ul>

<h3>Tasting & Roast Profile:</h3>
<ul>
  <li><strong>Roast:</strong> Medium-Dark</li>
  <li><strong>Aroma:</strong> Rich & Harmonious</li>
  <li><strong>Acidity:</strong> Low & Smooth</li>
  <li><strong>Body:</strong> Full & Creamy</li>
</ul>

<h3>Brewing Recommendation:</h3>
<p>Add 1–2 teaspoons (approx. 2g) of Davidoff Crema Intense granules into your cup. Pour 150ml of hot (approx. 85°C–90°C) water. Stir gently and watch the exquisite golden crema form instantly.</p>`,
      tags: ['Davidoff', 'Davidoff Coffee', 'Crema Intense', 'Davidoff Crema', 'Instant Coffee', 'Imported Coffee', 'Arabica Coffee', 'Coffee 100g', 'Coffee Bangladesh', 'DCC Corner', 'Debidoff Coffee', 'Davidoff 100g', 'debidoff']
    },
    {
      name: 'Davidoff Fine Aroma Instant Coffee 100g',
      slug: 'davidoff-fine-aroma-instant-coffee-100g',
      brand: 'Davidoff',
      category: categoryId,
      subcategory: 'Instant Coffee',
      images: ['/uploads/davidoff-fine-aroma-100g.png'],
      price: 1150,
      discountPrice: 1000,
      discountPercent: 13,
      countInStock: 60,
      sku: 'DAV-FINE-100G',
      weight: '100g',
      unit: 'Glass Jar',
      origin: 'Germany / Switzerland',
      isFeatured: true,
      rating: 4.9,
      numReviews: 24,
      shortDescription: '100% authentic imported Davidoff Fine Aroma instant coffee (100g). Selected Central & South American Arabica beans delivering an elegant, medium-roasted coffee with a delicate aroma and fruity notes.',
      description: `<p><strong>Davidoff Fine Aroma Instant Coffee 100g</strong> is the ultimate choice for discerning coffee connoisseurs who appreciate a mild, elegant, and fragrant brew. Made exclusively from 100% Arabica beans from Central America and Colombia, Fine Aroma is celebrated for its delicate body, refined character, and soft fruit-accented acidity.</p>

<h3>Key Features:</h3>
<ul>
  <li><strong>Elegant & Mild Blend:</strong> Carefully selected Arabica beans roasted to perfection for a balanced, vibrant taste.</li>
  <li><strong>Delicate Fruity Notes:</strong> Clean, crisp finish with subtle notes of citrus and berries.</li>
  <li><strong>100% Arabica Beans:</strong> Hand-picked premium crop from world-class high-altitude plantations.</li>
  <li><strong>Aroma-Sealed Glass Jar:</strong> 100g premium jar with a tight flavor-lock cap ensuring long-lasting freshness.</li>
  <li><strong>Original Certified Import:</strong> Authentic batch imported directly to DCC Corner in Bashundhara, Dhaka.</li>
</ul>

<h3>Tasting & Roast Profile:</h3>
<ul>
  <li><strong>Roast:</strong> Medium Roast</li>
  <li><strong>Aroma:</strong> Delicate & Floral</li>
  <li><strong>Acidity:</strong> Fresh & Refined</li>
  <li><strong>Intensity:</strong> Mild to Medium (Level 7)</li>
</ul>

<h3>Brewing Recommendation:</h3>
<p>Add 1–2 teaspoons into a cup. Add 150ml freshly boiled hot water (not boiling, ~90°C). Stir well. Perfect enjoyed black or with a splash of warm milk.</p>`,
      tags: ['Davidoff', 'Davidoff Coffee', 'Fine Aroma', 'Davidoff Fine Aroma', 'Instant Coffee', 'Imported Coffee', 'Arabica Coffee', 'Coffee 100g', 'Coffee Bangladesh', 'DCC Corner', 'Debidoff Coffee', 'Davidoff 100g', 'debidoff']
    },
    {
      name: 'Davidoff Rich Aroma Instant Coffee 100g',
      slug: 'davidoff-rich-aroma-instant-coffee-100g',
      brand: 'Davidoff',
      category: categoryId,
      subcategory: 'Instant Coffee',
      images: ['/uploads/davidoff-rich-aroma-100g.png'],
      price: 1150,
      discountPrice: 1000,
      discountPercent: 13,
      countInStock: 75,
      sku: 'DAV-RICH-100G',
      weight: '100g',
      unit: 'Glass Jar',
      origin: 'Germany / Switzerland',
      isFeatured: true,
      rating: 5.0,
      numReviews: 32,
      shortDescription: '100% authentic imported Davidoff Rich Aroma instant coffee (100g). Intense and spicy profile with rich acidity and vivid flavor, crafted from 100% luxury South American & East African Arabica beans.',
      description: `<p><strong>Davidoff Rich Aroma Instant Coffee 100g</strong> is a masterpiece of coffee blending. Combining select South American and East African Arabica beans, Rich Aroma delivers a bold, intense, and vividly spicy taste accompanied by a deeply satisfying fragrance that awakens your senses.</p>

<h3>Key Features:</h3>
<ul>
  <li><strong>Vivid & Spicy Aroma:</strong> An intense flavor profile complemented by pleasant, subtle notes of spice and fruit.</li>
  <li><strong>100% Premium Arabica:</strong> Selected from the world's finest high-grown Arabica harvests.</li>
  <li><strong>Full-Bodied Complexity:</strong> Rich mouthfeel with a lingering, memorable aftertaste.</li>
  <li><strong>Aroma-Preserving Glass Jar:</strong> 100g heavy glass jar with luxury red-banded branding and airtight cap.</li>
  <li><strong>100% Authentic Quality:</strong> Sourced through official international supply lines, 100% genuine guaranteed.</li>
</ul>

<h3>Tasting & Roast Profile:</h3>
<ul>
  <li><strong>Roast:</strong> Medium-Dark Roast</li>
  <li><strong>Aroma:</strong> Intense, Spicy & Invigorating</li>
  <li><strong>Acidity:</strong> Balanced & Vibrant</li>
  <li><strong>Intensity:</strong> High (Level 10)</li>
</ul>

<h3>Brewing Recommendation:</h3>
<p>Place 1–2 teaspoons (approx. 2g) in your mug. Pour 150ml of hot water (~90°C) and stir. Ideal for starting your morning with maximum focus and energy.</p>`,
      tags: ['Davidoff', 'Davidoff Coffee', 'Rich Aroma', 'Davidoff Rich Aroma', 'Instant Coffee', 'Imported Coffee', 'Arabica Coffee', 'Coffee 100g', 'Coffee Bangladesh', 'DCC Corner', 'Debidoff Coffee', 'Davidoff 100g', 'debidoff']
    },
    {
      name: 'Davidoff Espresso 57 Instant Coffee 100g',
      slug: 'davidoff-espresso-57-instant-coffee-100g',
      brand: 'Davidoff',
      category: categoryId,
      subcategory: 'Instant Coffee',
      images: ['/uploads/davidoff-espresso-57-100g.png'],
      price: 1150,
      discountPrice: 1000,
      discountPercent: 13,
      countInStock: 80,
      sku: 'DAV-ESP57-100G',
      weight: '100g',
      unit: 'Glass Jar',
      origin: 'Germany / Switzerland',
      isFeatured: true,
      rating: 5.0,
      numReviews: 41,
      shortDescription: '100% authentic imported Davidoff Espresso 57 instant coffee (100g). Crafted at a precise 57° roasting degree to unlock an intense, dark, and chocolatey Italian-style espresso experience.',
      description: `<p><strong>Davidoff Espresso 57 Instant Coffee 100g</strong> owes its legendary name to its specialized roast degree of 57. This exact roasting temperature strikes the ultimate harmony between roast time and intensity, unlocking deeply rich chocolate notes and an authentic dark espresso aroma made from 100% premium Arabica.</p>

<h3>Key Features:</h3>
<ul>
  <li><strong>Precision Roast Degree 57:</strong> Custom temperature profiling develops deep chocolatey and toasted nut nuances.</li>
  <li><strong>Intense Dark Espresso:</strong> Robust and bold character tailored for true espresso and dark roast enthusiasts.</li>
  <li><strong>100% Arabica Selection:</strong> Exclusively blended from prime Central and South American Arabica plantations.</li>
  <li><strong>Flavor-Lock Packaging:</strong> 100g glass jar with dark espresso styling that locks in roasting freshness.</li>
  <li><strong>Authentic Import Guarantee:</strong> 100% genuine product imported and stocked at DCC Corner.</li>
</ul>

<h3>Tasting & Roast Profile:</h3>
<ul>
  <li><strong>Roast:</strong> Dark Espresso Roast</li>
  <li><strong>Aroma:</strong> Dark, Chocolatey & Roasted</li>
  <li><strong>Acidity:</strong> Low & Smooth</li>
  <li><strong>Intensity:</strong> Maximum Intensity (Level 11)</li>
</ul>

<h3>Brewing Recommendation:</h3>
<p>Add 1–2 teaspoons into a cup. Add 100–150ml of hot water (approx. 90°C). Enjoy as a powerful black espresso, or use as the base for a rich cappuccino or iced latte.</p>`,
      tags: ['Davidoff', 'Davidoff Coffee', 'Espresso 57', 'Davidoff Espresso 57', 'Instant Coffee', 'Imported Coffee', 'Dark Roast Coffee', 'Arabica Coffee', 'Coffee 100g', 'Coffee Bangladesh', 'DCC Corner', 'Debidoff Coffee', 'Davidoff 100g', 'debidoff']
    }
  ];

  for (const prod of davidoffProducts) {
    const existing = await Product.findOne({ slug: prod.slug });
    if (existing) {
      await Product.findByIdAndUpdate(existing._id, prod);
      console.log('Updated:', prod.name);
    } else {
      await Product.create(prod);
      console.log('Created:', prod.name);
    }
  }

  console.log('All 4 Davidoff products successfully added/updated!');
  process.exit(0);
}

insertDavidoff().catch(err => {
  console.error(err);
  process.exit(1);
});
