import { useState } from "react";
import { ChevronRight, Star, ShoppingCart, Sparkles } from "lucide-react";

const cn = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(" ");

interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
}

interface Platform {
  name: string;
  color: string;
  gradient: string;
}

const productsByStore: Record<string, Product[]> = {
  Steam: [
    { id: 1, name: "Elden Ring", price: 59.99, rating: 9.2, image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&h=400&fit=crop", category: "Action RPG" },
    { id: 2, name: "Baldur's Gate 3", price: 69.99, rating: 9.5, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=400&fit=crop", category: "RPG" },
    { id: 3, name: "Cyberpunk 2077", price: 49.99, rating: 8.7, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&h=400&fit=crop", category: "Action" },
    { id: 4, name: "Starfield", price: 69.99, rating: 8.9, image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=300&h=400&fit=crop", category: "RPG" },
    { id: 5, name: "Portal 2", price: 19.99, rating: 9.3, image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=400&fit=crop", category: "Puzzle" },
    { id: 6, name: "Half-Life 2", price: 9.99, rating: 9.4, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop", category: "FPS" },
  ],
  "PlayStation Store": [
    { id: 7, name: "God of War Ragnarök", price: 69.99, rating: 9.3, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=400&fit=crop", category: "Action" },
    { id: 8, name: "Final Fantasy VII Rebirth", price: 69.99, rating: 9.1, image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=300&h=400&fit=crop", category: "RPG" },
    { id: 9, name: "Spider-Man 2", price: 69.99, rating: 8.8, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop", category: "Action" },
    { id: 10, name: "Astro's Playroom", price: 39.99, rating: 8.5, image: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?w=300&h=400&fit=crop", category: "Platformer" },
    { id: 11, name: "Hogwarts Legacy", price: 59.99, rating: 8.2, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&h=400&fit=crop", category: "RPG" },
    { id: 12, name: "Kena: Bridge of Spirits", price: 39.99, rating: 8.0, image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=300&h=400&fit=crop", category: "Action" },
  ],
  "Xbox Store": [
    { id: 13, name: "Starfield", price: 69.99, rating: 8.9, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&h=400&fit=crop", category: "RPG" },
    { id: 14, name: "Forza Motorsport", price: 69.99, rating: 8.6, image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=300&h=400&fit=crop", category: "Racing" },
    { id: 15, name: "Halo Infinite", price: 69.99, rating: 8.4, image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=300&h=400&fit=crop", category: "FPS" },
    { id: 16, name: "Gears 5", price: 39.99, rating: 8.1, image: "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=300&h=400&fit=crop", category: "TPS" },
    { id: 17, name: "Sea of Thieves", price: 39.99, rating: 8.3, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&h=400&fit=crop", category: "Adventure" },
    { id: 18, name: "Minecraft", price: 26.99, rating: 9.0, image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=400&fit=crop", category: "Sandbox" },
  ],
  "App Store": [
    { id: 19, name: "Monument Valley 2", price: 4.99, rating: 9.2, image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=300&h=400&fit=crop", category: "Puzzle" },
    { id: 20, name: "Alto's Adventure", price: 4.99, rating: 8.9, image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=400&fit=crop", category: "Arcade" },
    { id: 21, name: "The Room Three", price: 5.99, rating: 9.3, image: "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?w=300&h=400&fit=crop", category: "Puzzle" },
    { id: 22, name: "Outlanders", price: 4.99, rating: 8.7, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&h=400&fit=crop", category: "Strategy" },
    { id: 23, name: "Two Dots", price: 2.99, rating: 8.5, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop", category: "Puzzle" },
    { id: 24, name: "Mini Metro", price: 3.99, rating: 9.1, image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=400&fit=crop", category: "Strategy" },
  ],
  "Epic Games": [
    { id: 25, name: "Fortnite", price: 0.00, rating: 8.5, image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=400&fit=crop", category: "Battle Royale" },
    { id: 26, name: "Rocket League", price: 0.00, rating: 8.8, image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=300&h=400&fit=crop", category: "Sports" },
    { id: 27, name: "Unreal Engine 5", price: 0.00, rating: 9.0, image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&h=400&fit=crop", category: "Development" },
    { id: 28, name: "Dead by Daylight", price: 19.99, rating: 8.2, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=400&fit=crop", category: "Survival" },
    { id: 29, name: "Alan Wake 2", price: 59.99, rating: 8.7, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&h=400&fit=crop", category: "Thriller" },
    { id: 30, name: "Control", price: 39.99, rating: 8.4, image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=300&h=400&fit=crop", category: "Action" },
  ],
};

const platforms: Platform[] = [
  { name: "Steam", color: "#FF8C42", gradient: "from-orange-500 to-amber-500" },
  { name: "PlayStation Store", color: "#0070CC", gradient: "from-blue-500 to-cyan-500" },
  { name: "Xbox Store", color: "#107C10", gradient: "from-green-500 to-emerald-500" },
  { name: "App Store", color: "#007AFF", gradient: "from-blue-400 to-sky-500" },
  { name: "Epic Games", color: "#8B5CF6", gradient: "from-violet-500 to-fuchsia-500" },
];

const PlatformCard = ({ platform, isSelected, onClick }: { platform: Platform; isSelected: boolean; onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);
  const active = isHovered || isSelected;

  return (
    <div
      className={cn(
        "relative rounded-2xl transition-all duration-700 cursor-pointer group",
        "backdrop-blur-md bg-white/5 border border-white/10",
        active && "scale-[1.02]"
      )}
      style={{
        boxShadow: active
          ? `0 20px 70px -20px ${platform.color}40, 0 0 0 1px ${platform.color}20, inset 0 1px 0 0 rgba(255,255,255,0.1)`
          : "0 4px 20px -4px rgba(0,0,0,0.3), inset 0 1px 0 0 rgba(255,255,255,0.05)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div
        className={cn(
          "absolute inset-0 rounded-2xl bg-gradient-to-br transition-opacity duration-700",
          platform.gradient,
          active ? "opacity-[0.08]" : "opacity-0"
        )}
      />

      <div className="relative p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "w-1.5 h-8 rounded-full transition-all duration-700",
                active ? "opacity-100" : "opacity-0"
              )}
              style={{ backgroundColor: platform.color }}
            />
            <h3 className={cn(
              "font-bold text-lg tracking-tight transition-all duration-700",
              active ? "text-white translate-x-0" : "text-white/80 -translate-x-2"
            )}>
              {platform.name}
            </h3>
          </div>
          <ChevronRight
            className={cn(
              "w-5 h-5 transition-all duration-700",
              active ? "translate-x-1 opacity-100" : "translate-x-0 opacity-40"
            )}
            style={{ color: active ? platform.color : "#94a3b8" }}
          />
        </div>

        <div className={cn(
          "flex items-center gap-2 text-sm transition-all duration-700",
          active ? "text-slate-300 opacity-100" : "text-slate-500 opacity-0"
        )}>
          <Sparkles className="w-4 h-4" style={{ color: platform.color }} />
          <span>Explore collection</span>
        </div>
      </div>

      <div
        className={cn(
          "absolute inset-0 rounded-2xl transition-opacity duration-700 pointer-events-none",
          active ? "opacity-100" : "opacity-0"
        )}
        style={{
          background: `radial-gradient(600px circle at 50% 50%, ${platform.color}15, transparent 40%)`
        }}
      />
    </div>
  );
};

const ProductCard = ({ product, platformColor }: { product: Product; platformColor: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn(
        "group relative rounded-xl overflow-hidden transition-all duration-500 cursor-pointer",
        "bg-slate-900/50 backdrop-blur-sm border border-white/5"
      )}
      style={{
        transform: isHovered ? "translateY(-12px)" : "translateY(0)",
        boxShadow: isHovered
          ? `0 32px 64px -12px rgba(0,0,0,0.4), 0 0 0 1px ${platformColor}20`
          : "0 8px 24px -8px rgba(0,0,0,0.3)"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: isHovered ? "scale(1.15)" : "scale(1)" }}
        />

        <div className={cn(
          "absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent",
          "transition-opacity duration-500",
          isHovered ? "opacity-100" : "opacity-60"
        )} />

        <div className={cn(
          "absolute top-3 right-3 px-3 py-1.5 rounded-lg backdrop-blur-md",
          "bg-black/40 border border-white/10 transition-all duration-500",
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        )}>
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5" style={{ color: platformColor }} fill={platformColor} />
            <span className="text-white text-sm font-bold">{product.rating}</span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className={cn(
            "transition-all duration-500",
            isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          )}>
            <p className="text-xs font-medium mb-1" style={{ color: platformColor }}>
              {product.category}
            </p>
            <h4 className="text-white font-bold text-base mb-3 leading-tight">
              {product.name}
            </h4>
          </div>
        </div>
      </div>

      <div className="relative p-4 bg-slate-900/80 backdrop-blur-sm border-t border-white/5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 mb-1">Price</p>
            <p className="text-white font-bold text-lg">
              {product.price === 0 ? "Free" : `$${product.price.toFixed(2)}`}
            </p>
          </div>
          <button
            className={cn(
              "p-3 rounded-xl transition-all duration-500",
              "hover:scale-110 active:scale-95"
            )}
            style={{
              backgroundColor: platformColor,
              boxShadow: `0 8px 24px -8px ${platformColor}60`
            }}
          >
            <ShoppingCart className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedPlatform, setSelectedPlatform] = useState("Steam");
  const selectedPlatformData = platforms.find(p => p.name === selectedPlatform);
  const selectedProducts = productsByStore[selectedPlatform] || [];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black" />

      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20" />
      </div>

      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 20% 50%, ${selectedPlatformData?.color}15 0%, transparent 50%),
                       radial-gradient(circle at 80% 80%, ${selectedPlatformData?.color}10 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10">
        <div className="max-w-[1600px] mx-auto px-8 py-12">
          <div className="mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Gaming Hub
            </h1>
            <p className="text-xl text-slate-400">
              Discover premium titles across all platforms
            </p>
          </div>

          <div className="grid lg:grid-cols-[360px_1fr] gap-8 xl:gap-12">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
                Platforms
              </h2>
              {platforms.map((platform) => (
                <PlatformCard
                  key={platform.name}
                  platform={platform}
                  isSelected={selectedPlatform === platform.name}
                  onClick={() => setSelectedPlatform(platform.name)}
                />
              ))}
            </div>

            <div>
              <div className="mb-8 flex items-center gap-4">
                <div
                  className="w-2 h-16 rounded-full"
                  style={{ backgroundColor: selectedPlatformData?.color }}
                />
                <div>
                  <h2 className="text-4xl font-bold text-white mb-2">
                    {selectedPlatform}
                  </h2>
                  <p className="text-slate-400">
                    {selectedProducts.length} games available
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {selectedProducts.map((product, index) => (
                  <div
                    key={product.id}
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                    }}
                  >
                    <ProductCard
                      product={product}
                      platformColor={selectedPlatformData?.color || "#FF8C42"}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
