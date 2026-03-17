import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Leaf, Shield, Truck } from "lucide-react";
import { motion } from "motion/react";
import ProductCard from "../components/ProductCard";
import { useFeaturedProducts } from "../hooks/useQueries";

const categories = [
  {
    label: "Vegetables",
    slug: "vegetable",
    image: "/assets/generated/category-vegetables.dim_600x400.jpg",
    desc: "Fresh seasonal picks",
  },
  {
    label: "Accessories",
    slug: "accessory",
    image: "/assets/generated/category-accessories.dim_600x400.jpg",
    desc: "Eco-friendly tools",
  },
  {
    label: "Bundles",
    slug: "bundle",
    image: "/assets/generated/category-bundles.dim_600x400.jpg",
    desc: "Value packs & boxes",
  },
];

const blogPosts = [
  {
    title: "Why Organic Farming Matters for Your Health",
    excerpt:
      "Discover the science behind organic produce and how it affects your wellbeing over time.",
    date: "March 10, 2026",
    image: "/assets/generated/blog-farm.dim_600x400.jpg",
  },
  {
    title: "Seasonal Guide: What to Eat in Spring",
    excerpt:
      "Spring brings a bounty of delicate greens, radishes, and early root vegetables. Here's what to look for.",
    date: "March 3, 2026",
    image: "/assets/generated/category-vegetables.dim_600x400.jpg",
  },
];

const features = [
  { icon: Truck, title: "Free Delivery", desc: "On orders over $50" },
  { icon: Leaf, title: "100% Organic", desc: "Certified by USDA" },
  { icon: Shield, title: "Safe & Secure", desc: "Encrypted checkout" },
  { icon: Heart, title: "Farm-Fresh", desc: "Harvested to order" },
];

const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4"];

export default function HomePage() {
  const { data: featured, isLoading } = useFeaturedProducts();

  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-[560px] flex items-center overflow-hidden"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-farm.dim_1600x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="hero.section"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-lg"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-green-300 mb-3">
              🌱 Farm to Table
            </span>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-white leading-tight mb-4">
              Pure Organic
              <br />
              From Our Farms
            </h1>
            <p className="text-white/80 text-base mb-8 leading-relaxed">
              Handpicked organic vegetables and eco-friendly accessories, grown
              with love and delivered fresh to your door.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/catalog">
                <Button
                  size="lg"
                  className="gap-2 font-semibold"
                  data-ocid="hero.primary_button"
                >
                  Shop Now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white/50 text-white bg-white/10 hover:bg-white/20 font-semibold"
                data-ocid="hero.secondary_button"
              >
                Our Story
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{title}</div>
                <div className="text-xs text-white/60">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section
        className="py-16 px-4 sm:px-6 max-w-7xl mx-auto"
        data-ocid="featured.section"
      >
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">
              Handpicked
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-1">
              Featured Products
            </h2>
          </div>
          <Link to="/catalog">
            <Button
              variant="outline"
              size="sm"
              className="gap-1 hidden sm:flex"
              data-ocid="featured.link"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {SKELETON_KEYS.map((k) => (
              <div key={k} className="space-y-3">
                <Skeleton className="h-52 w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : featured && featured.length > 0 ? (
          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
            data-ocid="featured.list"
          >
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-ocid="featured.empty_state">
            <p className="text-muted-foreground mb-4">
              No featured products yet.
            </p>
            <Link to="/catalog">
              <Button variant="outline" data-ocid="featured.link">
                Browse All Products
              </Button>
            </Link>
          </div>
        )}
      </section>

      {/* Explore Categories */}
      <section className="py-16 bg-muted" data-ocid="categories.section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">
              Browse by type
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-1">
              Explore Categories
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link to="/catalog" data-ocid="categories.link">
                  <div className="relative h-56 rounded-2xl overflow-hidden group cursor-pointer">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)",
                      }}
                    />
                    <div className="absolute bottom-4 left-4">
                      <h3 className="font-display text-xl font-bold text-white">
                        {cat.label}
                      </h3>
                      <p className="text-white/70 text-sm">{cat.desc}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About + Blog */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">
              Our Story
            </span>
            <h2 className="font-display text-3xl font-bold text-foreground mt-1 mb-4">
              About Akhuj
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Akhuj was founded with one simple belief: everyone deserves access
              to clean, nutrient-dense food grown without harmful chemicals. We
              partner directly with certified organic farmers to bring you the
              freshest seasonal produce.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              From heirloom tomatoes to biodegradable gardening tools, every
              product in our catalog is chosen with the health of your family
              and our planet in mind.
            </p>
            <Button
              variant="outline"
              className="gap-2"
              data-ocid="about.secondary_button"
            >
              Learn More <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">
              Latest
            </span>
            <h2 className="font-display text-3xl font-bold text-foreground mt-1 mb-5">
              Fresh From the Blog
            </h2>
            <div className="space-y-4">
              {blogPosts.map((post, i) => (
                <motion.div
                  key={post.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex gap-4 group cursor-pointer"
                  data-ocid={`blog.item.${i + 1}`}
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-tight mb-1">
                      {post.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {post.excerpt}
                    </p>
                    <span className="text-xs text-primary/60 mt-1 block">
                      {post.date}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
