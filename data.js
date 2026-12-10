var allProducts = {
  beautyProducts: {
    skinCare: {
      "loreal paris": {
        "face wash": {
          name: "L'Oreal Paris Hydra Fresh Face Wash",
          price: "620",
          description:
            "Gentle daily cleanser that removes dirt and oil while keeping skin fresh and hydrated.",
          src: "https://cozmetica.pk/cdn/shop/files/L_OrealParisGlycolic-BrightGlowingDailyCleanserFoam100ml_f3ab84f2-0607-44b8-b013-75483632f9bc.webp?v=1793087996",
        },
        "night cream": {
          name: "L'Oreal Paris Revitalift Night Cream",
          price: "1850",
          description:
            "Anti-aging night cream that helps reduce the look of fine lines and dullness.",
          src: "https://static.sweetcare.com/img/prd/488/v-638200523856694562/loreal-paris-017127ol-1.webp",
        },
      },
      ponds: {
        "face wash": {
          name: "Ponds Face wash",
          price: "509",
          description:
            "Skincare routines in Pakistan are increasingly focused on brightening, cleansing, and maintaining a healthy glow due to rising pollution, sun exposure.",
          src: "https://luxuronline.com/wp-content/uploads/2026/08/Ponds-face-wash-Naisorcinol-price-in-pakistan.webp",
        },
        "vanishing cream": {
          name: "Ponds Vanishing Cream",
          price: "290",
          description:
            "Light, non-greasy day cream that moisturizes and gives skin a smooth, matte finish.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBcb_SEGbvihaIQv9m7S7xlMQXGOwh7T_rpSpeNf2WrzHu2If3T-1KqmI&s=10",
        },
        "lip balm": {
          name: "Ponds Lip Balm",
          price: "180",
          description:
            "Soft lip balm that keeps lips moisturized and prevents dryness and chapping.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkEam1MsIiUeLP_WYJvxDYAXu5ZjYQkhMJHs9B8enN29bAqLR0rqHpsUA8&s=10",
        },
      },
      nivea: {
        cream: {
          name: "Nivea Soft Moisturizing Cream",
          price: "450",
          description:
            "Light, non-greasy cream that keeps face, hands and body soft all day.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG2_5rpxtEclHCLNLN4pWB2rorQhc8YgDaOFZIbfJ9Dw&s=10",
        },
      },
      garnier: {
        "face wash": {
          name: "Garnier Neem Face Wash",
          price: "560",
          description:
            "Deep-cleansing face wash with neem that helps fight pimples and oil.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzG9PH5G4J4mEII6FevRyW3k1xFYvWxw3GncP1GiGQHu5-Te3nbePu1BM&s=10",
        },
      },
      neutrogena: {
        sunscreen: {
          name: "Neutrogena Ultra Sheer Sunscreen",
          price: "2400",
          description:
            "Lightweight, non-sticky sunscreen for daily protection from the sun.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1fhLjF0U0RLoYgoE52CgT7icGpELwR4Mlo1RFGOhtcQ&s=10",
        },
      },
    },
    hairCare: {
      sunsilk: {
        shampoo: {
          name: "Sunsilk Black Shine Shampoo",
          price: "450",
          description:
            "Nourishing shampoo that adds shine and strength to dull, damaged hair.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI3iabIuoaW75jBIUiZ_DI1izrXUY35Uu4OmPXDMSPJg&s=10",
        },
      },
      "head & shoulders": {
        shampoo: {
          name: "Head & Shoulders Anti-Dandruff Shampoo",
          price: "520",
          description:
            "Fights dandruff and itchy scalp while leaving hair clean and fresh.",
          src: "https://alfatah.pk/cdn/shop/files/AFP-000342757-1000.png?v=1690216330",
        },
      },
      pantene: {
        conditioner: {
          name: "Pantene Pro-V Conditioner",
          price: "480",
          description:
            "Smooths and strengthens hair to reduce breakage and frizz.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpGvKnJdDVgs5z4vTitK5zkcn0MdQRVwu0vjw0kjCzbuNV-j4hh-djDxiJ&s=10",
        },
      },
      dove: {
        shampoo: {
          name: "Dove Intense Repair Shampoo",
          price: "540",
          description:
            "Repairs damaged hair and leaves it soft, smooth and manageable.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEntlLYB9dpbQjGDt8HHUn9xA9jLcsBFsFsNpIJm3pTA&s=10",
        },
      },
      parachute: {
        "coconut oil": {
          name: "Parachute Coconut Oil",
          price: "380",
          description: "Pure coconut oil that nourishes hair and scalp.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFsxC9OpF4LvYoCCmyZY-oPO7mR43pu7PqJ295KczLRA&s=10",
        },
      },
    },
    nailCare: {
      maybelline: {
        "nail polish": {
          name: "Maybelline Color Show Nail Polish",
          price: "399",
          description:
            "Long-lasting, quick-dry nail polish with a high-gloss finish.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCTMDydlMInhuzsA44L1LP0fsFrS5PNl8AzYn9cO0tgw&s=10",
        },
      },
      rimmel: {
        "nail polish": {
          name: "Rimmel Super Gel Nail Polish",
          price: "850",
          description:
            "Gel-effect nail polish with a glossy finish and no UV lamp needed.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgxq3pKIWGykuIxNMcLOxSrzO5mzra7BCkCUnYSq_p1g&s=10",
        },
      },
    },
    cosmetics: {
      maybelline: {
        lipstick: {
          name: "Maybelline Super Stay Matte Ink Lipstick",
          price: "1350",
          description:
            "Smudge-proof liquid lipstick with a long-wear matte finish.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLQloKvt4fj32JnE3cB1As1phxXuPZ03XYE5QWwqKTVQ&s",
        },
        mascara: {
          name: "Maybelline Lash Sensational Mascara",
          price: "1450",
          description:
            "Fans out lashes for a full, defined look without clumping.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBMrxjr3ZhR14eieB0X9stQW0VSvvp5xdwmmhVtAD4_w&s=10",
        },
      },
      "loreal paris": {
        foundation: {
          name: "L'Oreal True Match Foundation",
          price: "2800",
          description:
            "Natural-looking liquid foundation that blends with your skin tone.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9-0e-ZBl12RlLWw9neMGilu9XTEYo4YyA5Cl9A_0l_A&s=10",
        },
      },
      revlon: {
        lipstick: {
          name: "Revlon Super Lustrous Lipstick",
          price: "1600",
          description:
            "Creamy, rich-colour lipstick that keeps lips soft and shiny.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjw9li35dIfgz6ANhz7i6Dmbkb6Rke_6Jb8su3HD8kEw&s=10",
        },
      },
      nyx: {
        eyeliner: {
          name: "NYX Epic Ink Eyeliner",
          price: "1500",
          description: "Waterproof liquid eyeliner with a precise brush tip.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQULtn5Mql1LqhNemCTh_CnVcZfXqlCTz95SgoreAQ-HA&s=10",
        },
      },
    },
  },
  homeAppliance: {
    kitchen: {
      philips: {
        "air fryer": {
          name: "Philips Air Fryer",
          price: "28999",
          description:
            "Cooks crispy food with little to no oil. Easy to clean with a large basket.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOqoH9bEUIoqIp3ONVCOUf9lgj2RMzBuiQgSGZUr56mA&s=10",
        },
      },
      westpoint: {
        kettle: {
          name: "West Point Electric Kettle",
          price: "3800",
          description:
            "Fast-boiling stainless steel kettle with auto shut-off.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYWtXwtkCQsPSKoBxN4yvZU4oPZYoH4ZaTY0kmbQ0SWQ&s=10",
        },
        blender: {
          name: "West Point Deluxe Blender",
          price: "5500",
          description: "Powerful blender for juices, shakes and sauces.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBS0656qJQ5QxEk9eGp_KNRyBEnNkaakZx0kvj8JDWWA&s",
        },
      },
      dawlance: {
        "microwave oven": {
          name: "Dawlance Microwave Oven",
          price: "24500",
          description:
            "Easy-to-use microwave oven for reheating, cooking and defrosting.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-NxJ5_q8X_-KJqIZkrYCq_aUAxbGd9I-xPdusUDw_Rg&s=10",
        },
      },
      anex: {
        toaster: {
          name: "Anex 2-Slice Toaster",
          price: "4200",
          description: "Compact toaster with adjustable browning control.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ_9NLQsxu1JYY2N_G7hC77YZxI-_5bmQ85fcA2Cfaeg&s=10",
        },
      },
      kenwood: {
        "hand blender": {
          name: "Kenwood Hand Blender",
          price: "6500",
          description: "Powerful hand blender for soups, smoothies and sauces.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJY65iCig6J8S2liYgSGAgnTuc3rT25YTFwyzFy4Xs3Q&s=10",
        },
      },
    },
    cooling: {
      pel: {
        "ceiling fan": {
          name: "PEL Ceiling Fan",
          price: "11500",
          description:
            "Quiet, energy-saving ceiling fan with strong airflow for the whole room.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEqM1zU5hjvH40kq8MUMnqp6TJf03kp4CQrjeBYtcw1w&s=10",
        },
      },
      orient: {
        "pedestal fan": {
          name: "Orient Pedestal Fan",
          price: "9800",
          description:
            "Energy-saving pedestal fan with adjustable height and strong airflow.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpXA14eKUuTcZw8cGNlf3_6LKgl9rlTBTh4NxXO1E-_w&s=10",
        },
      },
      haier: {
        "split ac": {
          name: "Haier Split AC 1.5 Ton",
          price: "145000",
          description:
            "Energy-saving split air conditioner for quick, quiet cooling.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2xEogeg1-RWfxuOqvhvqvpA3L82qzfJlee2h-6m8A7g&s=10",
        },
      },
    },
    laundry: {
      haier: {
        "washing machine": {
          name: "Haier Top Load Washing Machine",
          price: "52000",
          description:
            "Fully automatic washing machine with multiple wash programs.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoJD2jB8wWNMyEwIYAPuw7Q7k0l0xugPf9Nqlb95Qa9Q&s=10",
        },
      },
      philips: {
        "steam iron": {
          name: "Philips Steam Iron",
          price: "5800",
          description: "Steam iron that removes wrinkles quickly and evenly.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBooqn91IhJZRmVIdr_i9sVas1WNlEu8QR-S7_-KlBkg&s=10",
        },
      },
    },
  },
  accessories: {
    watches: {
      "style co": {
        "analog watch": {
          name: "Analog Leather Strap Watch",
          price: "6500",
          description:
            "Classic analog watch with a genuine-look leather strap.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKz_H2dqB_5HlnchQjd5_UiJ-dEAMFojR9ahy5X9s9xw&s=10",
        },
      },
      casio: {
        "digital watch": {
          name: "Casio Digital Watch",
          price: "4500",
          description:
            "Durable digital watch with date, alarm and stopwatch functions.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgsHXOamyWjwuCWM2EfpVxq26B1aM-_Zjwjkz0MC6VEQ&s=10",
        },
      },
    },
    bags: {
      "ladies bags": {
        handbag: {
          name: "Ladies Handbag",
          price: "3500",
          description:
            "Stylish handbag with roomy compartments for everyday use.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRpnH1IuWvOQVGY0TKHOPMGGMpWX7vsmEOxRa-keYong&s=10",
        },
      },
      generic: {
        backpack: {
          name: "Laptop Backpack",
          price: "2500",
          description:
            "Water-resistant backpack with padded laptop compartment and multiple pockets.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE5iMZllCuqDbe_QV8ceARDhWCKw6CGHfI49ddHGLk_Q&s=10",
        },
      },
    },
    eyewear: {
      "sun style": {
        sunglasses: {
          name: "Polarized Sunglasses",
          price: "1800",
          description:
            "UV-protected polarized sunglasses with a lightweight frame.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy2uxbVftq0s-_AWtrX_aq_O6V1YZ4lJe40Ijan8z58A&s=10",
        },
      },
    },
    wallets: {
      "leather craft": {
        wallet: {
          name: "Leather Wallet",
          price: "1500",
          description: "Slim leather wallet with card slots and a coin pocket.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsGhYBfEeMmurV6y1iL8nlCinlZDTjZFGterlz2cly7Q&s=10",
        },
      },
    },
    belts: {
      "leather craft": {
        belt: {
          name: "Leather Belt",
          price: "1200",
          description:
            "Durable genuine-look leather belt for formal and casual wear.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs8_WiEHDZlQ9D0BSXmpg337bMTdFKDcW4e0kQpgnYTQ&s=10",
        },
      },
    },
  },
  gadgets: {
    audio: {
      jbl: {
        speaker: {
          name: "JBL Go 3 Bluetooth Speaker",
          price: "9500",
          description: "Portable waterproof speaker with bold sound.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9wtw6fmGLRCG81-P3G0xbNjIBDgpR1Psr9FGGQz9ooA&s=10",
        },
      },
      anker: {
        earbuds: {
          name: "Anker Soundcore Earbuds",
          price: "8500",
          description:
            "Wireless earbuds with clear sound, deep bass and long battery life.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmfYT3oRY5Cs8xmjmXWchEVZ_-URtYm9lw_li3gRgmEg&s=10",
        },
      },
    },
    "power banks": {
      "mi band": {
        "smart band": {
          name: "Mi Smart Band",
          price: "7500",
          description:
            "Fitness band with heart-rate tracking and long battery life.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8twNnsichy_innrZRPynqIiAVmo49vUR1tQiZBn47yA&s",
        },
      },
      xiaomi: {
        "power bank": {
          name: "Xiaomi 20000mAh Power Bank",
          price: "6500",
          description:
            "High-capacity power bank with fast charging and dual USB output.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_HsA6a83PZdjDigepp8PwvRrq-OupbwrQ4hclcIsL2Q&s=10",
        },
      },
    },
    phones: {
      samsung: {
        smartphone: {
          name: "Samsung Galaxy A15",
          price: "52000",
          description:
            "Smartphone with a large display, good camera and long battery life.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQUUXrT3CQ_EgVJrhY2dscmMExNtIOfAP-YJEXnaZcHg&s=10",
        },
      },
    },
    "computer accessories": {
      logitech: {
        "wireless mouse": {
          name: "Logitech M171 Wireless Mouse",
          price: "2200",
          description: "Reliable wireless mouse with a tiny USB receiver.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTeS8gNpKnZEdMOk3tWjnSebuJy8g18zMN_VQDMKk--w&s=10",
        },
      },
    },
    networking: {
      "tp-link": {
        "wifi router": {
          name: "TP-Link Wi-Fi Router",
          price: "7500",
          description:
            "Dual-band Wi-Fi router for fast and stable internet at home.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVcfpENKOk4WtwIhMDnVa8AsQf2LAk7dcfFLulNaiESg&s=10",
        },
      },
    },
    charging: {
      "fast charge": {
        charger: {
          name: "20W Fast Charger",
          price: "2500",
          description: "Compact fast charger for phones and tablets.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqytyeSOgv4jsYTQ9vpy4Kppnw2CJkeB5zNoHqcp7a-A&s=10",
        },
      },
    },
  },
  clothing: {
    men: {
      outfitters: {
        jeans: {
          name: "Slim Fit Denim Jeans",
          price: "3500",
          description:
            "Comfortable stretch denim jeans with a modern slim fit.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8FnTjpgpubpx1vB_IkNd8sRVNbXWf1A0w7QtVNy2iQg&s",
        },
        "polo shirt": {
          name: "Cotton Polo Shirt",
          price: "1800",
          description: "Soft cotton polo shirt for everyday comfort.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8FnTjpgpubpx1vB_IkNd8sRVNbXWf1A0w7QtVNy2iQg&s",
        },
      },
      "j.": {
        kurta: {
          name: "Men's Cotton Kurta",
          price: "3200",
          description:
            "Comfortable cotton kurta, ideal for everyday and festive wear.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSINTH9CbqSsG-nIuDayTyl69_H5MdXTFgxMgJHri0BSA&s=10",
        },
        "shalwar kameez": {
          name: "Men's Shalwar Kameez",
          price: "4500",
          description: "Classic shalwar kameez stitched in breathable fabric.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Slg8mVS002qAgEYkIvFoW_tOQGkU2QNNSawb_OGdow&s=10",
        },
      },
    },
    women: {
      sapphire: {
        kurti: {
          name: "Embroidered Kurti",
          price: "4200",
          description:
            "Elegant embroidered kurti, perfect for casual and festive wear.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ8p_8FwGScrLR0dNxNyhGcW2qQqBiNWdsH7FnwVhngw&s=10",
        },
        abaya: {
          name: "Women's Abaya",
          price: "6800",
          description: "Elegant abaya with a comfortable, modest cut.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdDVOhqpQ3SgPMn1xkm2islzZNxjm7-5A6bFjw9EVYfQ&s=10",
        },
      },
      khaadi: {
        "lawn suit": {
          name: "Printed Lawn 3-Piece Suit",
          price: "6500",
          description:
            "Breathable printed lawn suit with dupatta, perfect for summer.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7YdVu6-_MyXHfZJp_S9N7CnjsKs8GD9mzZaFJvby_Dw&s=10",
        },
        scarf: {
          name: "Printed Scarf",
          price: "1200",
          description: "Soft printed scarf that goes well with any outfit.",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY899uZLbrDTk2yYK94C3Cvl40p6GcEyQL8pke2NVnBQ&s",
        },
      },
    },
  },
};
