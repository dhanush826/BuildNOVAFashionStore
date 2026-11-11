import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

type Category = "Women" | "Men" | "Accessories";
type Product = {
  id: number;
  name: string;
  category: Category;
  price: number;
  image: string;
  imageAlt: string;
  description: string;
  tag?: string;
  colors: string[];
  sizes: string[];
};

type CartItem = { product: Product; quantity: number; size: string; color: string };
type View = "home" | "shop" | "product" | "wishlist" | "checkout" | "success";
type SortOption = "featured" | "newest" | "bestselling" | "price-low" | "price-high";

const apparelSizes = ["XS", "S", "M", "L", "XL"];

const products: Product[] = [
  {
    id: 1,
    name: "The Sculpted Blazer",
    category: "Women",
    price: 425,
    image:
      "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Woman wearing a structured beige blazer",
    description:
      "An exercise in quiet confidence. Tailored from Italian wool with a sculpted waist, strong shoulder and hand-finished interior.",
    tag: "New",
    colors: ["#c4b19c", "#272727", "#e8e4dc"],
    sizes: apparelSizes,
  },
  {
    id: 2,
    name: "Noir Draped Jacket",
    category: "Women",
    price: 390,
    image:
      "https://images.unsplash.com/photo-1603189343302-e603f7add05a?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Model in a sculptural black jacket",
    description:
      "Fluid architecture in a matte crepe. An asymmetric drape and generous sleeves bring movement to an essential black layer.",
    tag: "Exclusive",
    colors: ["#171717", "#d3c8bb"],
    sizes: apparelSizes,
  },
  {
    id: 3,
    name: "Column Silk Dress",
    category: "Women",
    price: 520,
    image:
      "https://images.unsplash.com/photo-1664076458686-3449062080ac?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Woman in a long minimal dress",
    description:
      "Cut on the bias from sand-washed silk, this floor-skimming column falls with an effortless, liquid ease.",
    colors: ["#ded2c3", "#272727"],
    sizes: apparelSizes,
  },
  {
    id: 4,
    name: "Luminous Cotton Dress",
    category: "Women",
    price: 345,
    image:
      "https://images.unsplash.com/photo-1659522761084-79196b64abe4?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Model in a white sculptural dress",
    description:
      "A modern study in volume, crafted from crisp organic cotton with a precise neckline and softly gathered skirt.",
    tag: "Bestseller",
    colors: ["#f3f1ed", "#b2a28c"],
    sizes: apparelSizes,
  },
  {
    id: 5,
    name: "Obsidian Evening Dress",
    category: "Women",
    price: 580,
    image:
      "https://images.unsplash.com/photo-1728403905706-ea497d26262c?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Woman wearing an elegant black dress",
    description:
      "An elongated silhouette in double-layered satin, finished with a low back and delicate hand-draped detail.",
    colors: ["#131313", "#6c625d"],
    sizes: apparelSizes,
  },
  {
    id: 6,
    name: "Studio Wool Coat",
    category: "Men",
    price: 695,
    image:
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Man wearing a tailored neutral overcoat",
    description:
      "A softly structured overcoat in brushed virgin wool, designed with a generous lapel and clean concealed closure.",
    tag: "New",
    colors: ["#8b7967", "#272727"],
    sizes: apparelSizes,
  },
  {
    id: 7,
    name: "Fine Merino Knit",
    category: "Men",
    price: 235,
    image:
      "https://images.unsplash.com/photo-1559582798-678dfc71ccd8?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Man in a minimal dark knit",
    description:
      "A refined everyday knit spun from ultra-fine merino wool, with a relaxed shoulder and ribbed finish.",
    colors: ["#262522", "#b7aa96", "#e4e0d8"],
    sizes: apparelSizes,
  },
  {
    id: 8,
    name: "Arc Leather Bag",
    category: "Accessories",
    price: 460,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=88",
    imageAlt: "Structured tan leather handbag",
    description:
      "A curved top-handle bag crafted by hand in Florence from smooth calfskin with discreet brass hardware.",
    tag: "Icon",
    colors: ["#a87850", "#1d1b19", "#d8c9b7"],
    sizes: ["One Size"],
  },
];

const categoryTiles = [
  {
    name: "Women",
    image:
      "https://images.unsplash.com/photo-1715559522419-db7face19c1c?auto=format&fit=crop&w=1200&q=88",
    position: "center",
  },
  {
    name: "Men",
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=88",
    position: "center 25%",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=88",
    position: "center",
  },
];

function Icon({
  name,
  size = 20,
}: {
  name: "search" | "heart" | "bag" | "menu" | "close" | "arrow" | "minus" | "plus";
  size?: number;
}) {
  const paths: Record<string, ReactNode> = {
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.25 4.25" />
      </>
    ),
    heart: (
      <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    bag: (
      <>
        <path d="M5 8h14l-1 13H6L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    menu: (
      <>
        <path d="M3 7h18M3 17h18" />
      </>
    ),
    close: <path d="m5 5 14 14M19 5 5 19" />,
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    minus: <path d="M5 12h14" />,
    plus: <path d="M12 5v14M5 12h14" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === "heart" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Button({
  children,
  onClick,
  variant = "dark",
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "dark" | "light" | "outline";
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button type={type} onClick={onClick} className={`button button--${variant} ${className}`}>
      {children}
    </button>
  );
}

function ProductCard({
  product,
  wished,
  onWish,
  onOpen,
}: {
  product: Product;
  wished: boolean;
  onWish: () => void;
  onOpen: () => void;
}) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <button className="product-card__open" onClick={onOpen} aria-label={`View ${product.name}`}>
          <img className="product-card__image" src={product.image} alt={product.imageAlt} />
        </button>
        {product.tag && <span className="product-card__tag">{product.tag}</span>}
        <button
          className={`icon-button product-card__wish ${wished ? "is-active" : ""}`}
          onClick={onWish}
          aria-label={
            wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
          }
        >
          <Icon name="heart" size={17} />
        </button>
      </div>
      <button className="product-card__info" onClick={onOpen}>
        <span>
          <span className="eyebrow">{product.category}</span>
          <strong>{product.name}</strong>
        </span>
        <span className="product-card__price">${product.price}</span>
      </button>
    </article>
  );
}

export default function App() {
  const [view, setView] = useState<View>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [category, setCategory] = useState<"All" | Category>("All");
  const [sort, setSort] = useState<SortOption>("featured");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState(0);
  const [notice, setNotice] = useState("");
  const [newsletter, setNewsletter] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filtered = useMemo(() => {
    const result = products.filter(
      (product) =>
        (category === "All" || product.category === category) &&
        `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase()),
    );

    return result.sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "newest")
        return Number(b.tag === "New") - Number(a.tag === "New") || b.id - a.id;
      if (sort === "bestselling") {
        const score = (product: Product) =>
          product.tag === "Bestseller"
            ? 3
            : product.tag === "Icon"
              ? 2
              : product.tag === "Exclusive"
                ? 1
                : 0;
        return score(b) - score(a) || a.id - b.id;
      }
      return a.id - b.id;
    });
  }, [category, search, sort]);

  const searchResults = useMemo(
    () =>
      products.filter((product) =>
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [search],
  );

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    document.body.style.overflow = searchOpen || cartOpen || wishOpen || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen, cartOpen, wishOpen, menuOpen]);

  const navigate = (next: View) => {
    setView(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openShop = (nextCategory: "All" | Category = "All") => {
    setCategory(nextCategory);
    setSearch("");
    navigate("shop");
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes.includes("M") ? "M" : product.sizes[0]);
    setSelectedColor(0);
    navigate("product");
  };

  const toggleWishlist = (id: number) => {
    setWishlist((current) =>
      current.includes(id) ? current.filter((productId) => productId !== id) : [...current, id],
    );
  };

  const addToCart = (product: Product, size = "M", color = product.colors[0]) => {
    setCart((current) => {
      const index = current.findIndex(
        (item) => item.product.id === product.id && item.size === size && item.color === color,
      );
      if (index < 0) return [...current, { product, size, color, quantity: 1 }];
      return current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, quantity: item.quantity + 1 } : item,
      );
    });
    setNotice(`${product.name} added to your bag`);
    window.setTimeout(() => setNotice(""), 2400);
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart((current) =>
      current
        .map((item, itemIndex) =>
          itemIndex === index ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const newsletterSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (newsletter.trim()) setSubscribed(true);
  };

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2400);
  };

  const header = (
    <>
      <div className="announcement">
        Complimentary express delivery on orders over $300
        <button onClick={() => openShop("All")}>Discover the collection</button>
      </div>
      <header className="header">
        <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Icon name="menu" />
        </button>
        <nav className="nav nav--left" aria-label="Primary navigation">
          <button onClick={() => openShop("Women")}>Women</button>
          <button onClick={() => openShop("Men")}>Men</button>
          <button onClick={() => openShop("Accessories")}>Accessories</button>
        </nav>
        <button className="logo" onClick={() => navigate("home")} aria-label="NOVA home">
          NOVA
        </button>
        <nav className="nav nav--right" aria-label="Shopping tools">
          <button onClick={() => setSearchOpen(true)} aria-label="Search">
            <Icon name="search" />
          </button>
          <button onClick={() => navigate("wishlist")} aria-label="Wishlist" className="count-link">
            <Icon name="heart" />
            {wishlist.length > 0 && <span>{wishlist.length}</span>}
          </button>
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Shopping bag"
            className="count-link"
          >
            <Icon name="bag" />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>
        </nav>
      </header>
    </>
  );

  const footer = (
    <footer className="footer">
      <div className="footer__brand">
        <span className="logo logo--footer">NOVA</span>
        <p>Considered forms for a modern life.</p>
        <p className="footer__copyright">© 2025 NOVA Atelier</p>
      </div>
      <div>
        <h4>Client services</h4>
        <button onClick={() => showNotice("Our concierge is available Monday–Saturday")}>
          Contact us
        </button>
        <button onClick={() => showNotice("Complimentary returns are available within 30 days")}>
          Delivery & returns
        </button>
        <button onClick={() => showNotice("Care instructions are included with every NOVA piece")}>
          Care guide
        </button>
        <button onClick={() => showNotice("Private appointment requests open each Monday")}>
          Book an appointment
        </button>
      </div>
      <div>
        <h4>About NOVA</h4>
        <button onClick={() => navigate("home")}>Our story</button>
        <button onClick={() => showNotice("Every NOVA piece is finished by specialist ateliers")}>
          Craftsmanship
        </button>
        <button onClick={() => showNotice("NOVA sources natural fibres from certified partners")}>
          Responsibility
        </button>
        <button onClick={() => navigate("home")}>Journal</button>
      </div>
      <div>
        <h4>Follow</h4>
        <button onClick={() => showNotice("@nova.atelier")}>Instagram</button>
        <button onClick={() => showNotice("NOVA moodboards on Pinterest")}>Pinterest</button>
        <button onClick={() => showNotice("Private showrooms by appointment")}>
          New York · Paris · London
        </button>
      </div>
    </footer>
  );

  const home = (
    <main>
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1515511624704-b8916dcc30ea?auto=format&fit=crop&w=2200&q=92"
          alt="NOVA woman in a minimalist editorial setting"
        />
        <div className="hero__shade" />
        <div className="hero__content">
          <p className="eyebrow eyebrow--light">Spring / Summer 2025</p>
          <h1>
            The art of
            <br />
            quiet presence.
          </h1>
          <p>Precise silhouettes. Natural textures. A collection made to outlast the moment.</p>
          <Button variant="light" onClick={() => openShop("Women")}>
            Explore the collection <Icon name="arrow" size={17} />
          </Button>
        </div>
        <div className="hero__index">N° 01 — THE NEW COLLECTION</div>
      </section>

      <section className="intro section">
        <p className="eyebrow">The NOVA philosophy</p>
        <h2>We believe in fewer, better things.</h2>
        <p className="intro__copy">
          Each piece is considered in our Paris atelier and brought to life by makers chosen for
          their exceptional craft. Modern essentials, without excess.
        </p>
      </section>

      <section className="section product-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">New arrivals</p>
            <h2>The spring edit</h2>
          </div>
          <button className="text-link" onClick={() => openShop("All")}>
            View all pieces <Icon name="arrow" size={16} />
          </button>
        </div>
        <div className="product-grid product-grid--four">
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              wished={wishlist.includes(product.id)}
              onWish={() => toggleWishlist(product.id)}
              onOpen={() => openProduct(product)}
            />
          ))}
        </div>
      </section>

      <section className="editorial">
        <div className="editorial__image">
          <img
            src="https://images.unsplash.com/photo-1508964801641-4b2410705b73?auto=format&fit=crop&w=1400&q=90"
            alt="Woman photographed in monochrome for the NOVA journal"
          />
        </div>
        <div className="editorial__copy">
          <p className="eyebrow">NOVA Journal · Volume III</p>
          <h2>
            Form, feeling
            <br />
            and the space between.
          </h2>
          <p>
            An exploration of movement and restraint with artist Clara Miro, photographed at her
            home on the edge of the Atlantic.
          </p>
          <button className="text-link" onClick={() => showNotice("NOVA Journal · Volume III")}>
            Read the story <Icon name="arrow" size={16} />
          </button>
        </div>
      </section>

      <section className="section">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">Shop by world</p>
          <h2>Designed for every expression</h2>
        </div>
        <div className="category-grid">
          {categoryTiles.map((tile) => (
            <button
              key={tile.name}
              className="category-card"
              onClick={() => openShop(tile.name as Category)}
            >
              <img
                src={tile.image}
                alt={`${tile.name} collection`}
                style={{ objectPosition: tile.position }}
              />
              <span>{tile.name}</span>
              <small>
                Explore collection <Icon name="arrow" size={14} />
              </small>
            </button>
          ))}
        </div>
      </section>

      <section className="newsletter">
        <div>
          <p className="eyebrow">Private correspondence</p>
          <h2>Notes from the atelier</h2>
          <p>Discover new collections, stories and private events before anyone else.</p>
        </div>
        {subscribed ? (
          <div className="newsletter__success">Thank you. You’re now part of the NOVA circle.</div>
        ) : (
          <form onSubmit={newsletterSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={newsletter}
              onChange={(event) => setNewsletter(event.target.value)}
              placeholder="Your email address"
            />
            <button type="submit" aria-label="Subscribe">
              <Icon name="arrow" />
            </button>
          </form>
        )}
      </section>
    </main>
  );

  const shop = (
    <main className="shop-page">
      <div className="shop-intro">
        <p className="eyebrow">The collection</p>
        <h1>{category === "All" ? "Shop all" : category}</h1>
        <p>Essential pieces defined by material, proportion and the beauty of restraint.</p>
      </div>
      <div className="shop-tools">
        <div className="filters" role="group" aria-label="Product categories">
          {(["All", "Women", "Men", "Accessories"] as const).map((item) => (
            <button
              key={item}
              className={category === item ? "is-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="shop-actions">
          <button className="inline-search" onClick={() => setSearchOpen(true)}>
            <Icon name="search" size={17} /> Search
          </button>
          <label className="sort-control">
            <span>Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)}>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="bestselling">Bestselling</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>
      <div className="product-grid shop-grid">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wished={wishlist.includes(product.id)}
            onWish={() => toggleWishlist(product.id)}
            onOpen={() => openProduct(product)}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state">
          <h2>No pieces found</h2>
          <p>Try another search or explore the complete collection.</p>
          <Button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            View all
          </Button>
        </div>
      )}
    </main>
  );

  const productDetail = (
    <main className="detail-page">
      <button className="detail-back" onClick={() => openShop(category)}>
        ← Back to collection
      </button>
      <div className="detail">
        <div className="detail__visual">
          <img src={selectedProduct.image} alt={selectedProduct.imageAlt} />
          {selectedProduct.tag && <span>{selectedProduct.tag}</span>}
        </div>
        <div className="detail__info">
          <p className="eyebrow">{selectedProduct.category} · The new collection</p>
          <h1>{selectedProduct.name}</h1>
          <div className="detail__price">${selectedProduct.price}</div>
          <p className="detail__description">{selectedProduct.description}</p>
          <div className="detail__option">
            <div className="option-label">
              <span>Colour</span>
              <span>Atelier neutrals</span>
            </div>
            <div className="swatches">
              {selectedProduct.colors.map((color, index) => (
                <button
                  key={color}
                  aria-label={`Colour option ${index + 1}`}
                  className={selectedColor === index ? "is-active" : ""}
                  style={{ background: color }}
                  onClick={() => setSelectedColor(index)}
                />
              ))}
            </div>
          </div>
          <div className="detail__option">
            <div className="option-label">
              <span>Select size</span>
              <button
                onClick={() =>
                  showNotice("NOVA sizing follows standard international measurements")
                }
              >
                Size guide
              </button>
            </div>
            <div className="sizes">
              {selectedProduct.sizes.map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? "is-active" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <Button
            className="detail__add"
            onClick={() =>
              addToCart(selectedProduct, selectedSize, selectedProduct.colors[selectedColor])
            }
          >
            Add to bag — ${selectedProduct.price}
          </Button>
          <button
            className={`detail__wish ${wishlist.includes(selectedProduct.id) ? "is-active" : ""}`}
            onClick={() => toggleWishlist(selectedProduct.id)}
          >
            <Icon name="heart" size={17} />
            {wishlist.includes(selectedProduct.id) ? "Saved to wishlist" : "Add to wishlist"}
          </button>
          <div className="detail__accordions">
            <details open>
              <summary>Details & composition</summary>
              <p>Made in Italy. Responsibly sourced natural fibres. Dry clean only.</p>
            </details>
            <details>
              <summary>Delivery & returns</summary>
              <p>Complimentary express delivery and returns within 30 days.</p>
            </details>
          </div>
        </div>
      </div>
    </main>
  );

  const wishlistPage = (
    <main className="wishlist-page">
      <div className="wishlist-hero">
        <p className="eyebrow">Your selection</p>
        <h1>Wishlist</h1>
        <p>
          A considered collection of the pieces that caught your eye. Saved here for when the moment
          is right.
        </p>
      </div>
      {wishlist.length > 0 ? (
        <>
          <div className="wishlist-toolbar">
            <span>
              {wishlist.length} {wishlist.length === 1 ? "piece" : "pieces"}
            </span>
            <button onClick={() => setWishlist([])}>Clear wishlist</button>
          </div>
          <div className="product-grid wishlist-grid">
            {products
              .filter((product) => wishlist.includes(product.id))
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wished
                  onWish={() => toggleWishlist(product.id)}
                  onOpen={() => openProduct(product)}
                />
              ))}
          </div>
        </>
      ) : (
        <div className="wishlist-empty">
          <Icon name="heart" size={30} />
          <h2>Your wishlist is waiting</h2>
          <p>Save pieces you love with the heart icon and return to them at any time.</p>
          <Button onClick={() => openShop("All")}>Explore the collection</Button>
        </div>
      )}
    </main>
  );

  const checkout = (
    <main className="checkout-page">
      <button className="checkout-logo" onClick={() => navigate("home")}>
        NOVA
      </button>
      <div className="checkout-layout">
        <div className="checkout-form">
          <p className="eyebrow">Secure checkout</p>
          <h1>Complete your order</h1>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setCart([]);
              navigate("success");
            }}
          >
            <h3>Contact</h3>
            <label>
              Email address
              <input required type="email" placeholder="you@example.com" />
            </label>
            <h3>Delivery</h3>
            <div className="form-row">
              <label>
                First name
                <input required />
              </label>
              <label>
                Last name
                <input required />
              </label>
            </div>
            <label>
              Address
              <input required placeholder="Street and house number" />
            </label>
            <div className="form-row form-row--three">
              <label>
                City
                <input required />
              </label>
              <label>
                Postal code
                <input required />
              </label>
              <label>
                Country
                <select defaultValue="United States">
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>France</option>
                </select>
              </label>
            </div>
            <h3>Payment details</h3>
            <div className="payment-box">
              <label>
                Card number
                <input required inputMode="numeric" placeholder="0000 0000 0000 0000" />
              </label>
              <div className="form-row">
                <label>
                  Expiry
                  <input required placeholder="MM / YY" />
                </label>
                <label>
                  Security code
                  <input required placeholder="CVC" />
                </label>
              </div>
            </div>
            <Button type="submit" className="checkout-submit">
              Place order — ${subtotal.toFixed(2)}
            </Button>
            <p className="checkout-note">
              Demonstration checkout only. No payment will be processed.
            </p>
          </form>
        </div>
        <aside className="order-summary">
          <h3>Your order</h3>
          {cart.map((item, index) => (
            <div
              className="summary-item"
              key={`${item.product.id}-${item.size}-${item.color}-${index}`}
            >
              <img src={item.product.image} alt="" />
              <div>
                <strong>{item.product.name}</strong>
                <span>
                  Size {item.size} · Qty {item.quantity}
                </span>
                <span className="cart-color">
                  <i style={{ background: item.color }} /> Selected colour
                </span>
              </div>
              <span>${item.product.price * item.quantity}</span>
            </div>
          ))}
          <div className="summary-line">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-line">
            <span>Express delivery</span>
            <span>Complimentary</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>USD ${subtotal.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </main>
  );

  const success = (
    <main className="success-page">
      <div className="success-mark">N</div>
      <p className="eyebrow">Order confirmed</p>
      <h1>Thank you for choosing NOVA.</h1>
      <p>
        Your order is being prepared by our atelier. A confirmation has been sent to your email.
      </p>
      <Button onClick={() => navigate("home")}>Return home</Button>
    </main>
  );

  return (
    <div className="app">
      {view !== "checkout" && view !== "success" && header}
      {view === "home" && home}
      {view === "shop" && shop}
      {view === "product" && productDetail}
      {view === "wishlist" && wishlistPage}
      {view === "checkout" && checkout}
      {view === "success" && success}
      {view !== "checkout" && view !== "success" && footer}

      {notice && <div className="toast">{notice}</div>}

      <div
        className={`overlay ${searchOpen || cartOpen || wishOpen || menuOpen ? "is-open" : ""}`}
        onClick={() => {
          setSearchOpen(false);
          setCartOpen(false);
          setWishOpen(false);
          setMenuOpen(false);
        }}
      />

      <section className={`search-panel ${searchOpen ? "is-open" : ""}`} aria-hidden={!searchOpen}>
        <div className="search-panel__top">
          <span className="logo">NOVA</span>
          <button onClick={() => setSearchOpen(false)} aria-label="Close search">
            <Icon name="close" />
          </button>
        </div>
        <div className="search-panel__field">
          <Icon name="search" size={28} />
          <input
            autoFocus={searchOpen}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search the collection"
          />
          {search && <button onClick={() => setSearch("")}>Clear</button>}
        </div>
        <div className="search-panel__results">
          <p className="eyebrow">{search ? `${searchResults.length} results` : "Popular now"}</p>
          <div className="search-results">
            {(search ? searchResults : products.slice(0, 4)).map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  setSearchOpen(false);
                  openProduct(product);
                }}
              >
                <img src={product.image} alt="" />
                <span>
                  <strong>{product.name}</strong>
                  <small>${product.price}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <aside className={`drawer ${cartOpen ? "is-open" : ""}`} aria-hidden={!cartOpen}>
        <div className="drawer__header">
          <h2>
            Your bag <span>({cartCount})</span>
          </h2>
          <button onClick={() => setCartOpen(false)} aria-label="Close bag">
            <Icon name="close" />
          </button>
        </div>
        <div className="drawer__body">
          {cart.length === 0 ? (
            <div className="drawer-empty">
              <Icon name="bag" size={28} />
              <h3>Your bag is empty</h3>
              <p>Explore the latest collection and find your next signature piece.</p>
              <Button
                onClick={() => {
                  setCartOpen(false);
                  openShop("All");
                }}
              >
                Discover the collection
              </Button>
            </div>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={`${item.product.id}-${item.size}-${item.color}`}>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    openProduct(item.product);
                  }}
                >
                  <img src={item.product.image} alt={item.product.imageAlt} />
                </button>
                <div className="cart-item__info">
                  <strong>{item.product.name}</strong>
                  <span>Size {item.size}</span>
                  <span className="cart-color">
                    <i style={{ background: item.color }} /> Selected colour
                  </span>
                  <span>${item.product.price}</span>
                  <div className="quantity">
                    <button
                      onClick={() => updateQuantity(index, -1)}
                      aria-label="Decrease quantity"
                    >
                      <Icon name="minus" size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(index, 1)} aria-label="Increase quantity">
                      <Icon name="plus" size={14} />
                    </button>
                  </div>
                </div>
                <button
                  className="cart-item__remove"
                  onClick={() =>
                    setCart((current) => current.filter((_, itemIndex) => itemIndex !== index))
                  }
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer__footer">
            <div>
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <p>Taxes calculated at checkout. Complimentary express delivery.</p>
            <Button
              onClick={() => {
                setCartOpen(false);
                navigate("checkout");
              }}
            >
              Secure checkout
            </Button>
          </div>
        )}
      </aside>

      <aside className={`drawer ${wishOpen ? "is-open" : ""}`} aria-hidden={!wishOpen}>
        <div className="drawer__header">
          <h2>
            Wishlist <span>({wishlist.length})</span>
          </h2>
          <button onClick={() => setWishOpen(false)} aria-label="Close wishlist">
            <Icon name="close" />
          </button>
        </div>
        <div className="drawer__body">
          {wishlist.length === 0 ? (
            <div className="drawer-empty">
              <Icon name="heart" size={28} />
              <h3>Your wishlist is waiting</h3>
              <p>Save the pieces you love and return to them at any time.</p>
              <Button
                onClick={() => {
                  setWishOpen(false);
                  openShop("All");
                }}
              >
                Explore NOVA
              </Button>
            </div>
          ) : (
            products
              .filter((product) => wishlist.includes(product.id))
              .map((product) => (
                <div className="cart-item wishlist-item" key={product.id}>
                  <button
                    onClick={() => {
                      setWishOpen(false);
                      openProduct(product);
                    }}
                  >
                    <img src={product.image} alt={product.imageAlt} />
                  </button>
                  <div className="cart-item__info">
                    <strong>{product.name}</strong>
                    <span>{product.category}</span>
                    <span>${product.price}</span>
                    <button className="mini-add" onClick={() => addToCart(product)}>
                      Add to bag
                    </button>
                  </div>
                  <button className="cart-item__remove" onClick={() => toggleWishlist(product.id)}>
                    Remove
                  </button>
                </div>
              ))
          )}
        </div>
      </aside>

      <aside className={`mobile-nav ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div>
          <span className="logo">NOVA</span>
          <button onClick={() => setMenuOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <nav>
          <button onClick={() => openShop("Women")}>
            Women <Icon name="arrow" />
          </button>
          <button onClick={() => openShop("Men")}>
            Men <Icon name="arrow" />
          </button>
          <button onClick={() => openShop("Accessories")}>
            Accessories <Icon name="arrow" />
          </button>
          <button
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
          >
            Search <Icon name="search" />
          </button>
          <button onClick={() => navigate("wishlist")}>
            Wishlist <Icon name="heart" />
          </button>
        </nav>
        <p>New York · Paris · London</p>
      </aside>
    </div>
  );
}
