"""Run once after the server has started (so tables exist):
    python seed.py
"""
from app.db.session import SessionLocal
from app.models.category import Category

CATEGORIES = [
    ("Pottery & Terracotta", "pottery-terracotta", "Traditional clay work from regions like Khurja and Kutch."),
    ("Handloom Textiles", "handloom-textiles", "Banarasi, Chanderi, and other handwoven fabrics."),
    ("Block Printing", "block-printing", "Bagru and Sanganeri hand block-printed textiles."),
    ("Wood Carving", "wood-carving", "Saharanpur and Kashmiri wood craft traditions."),
    ("Metal Craft", "metal-craft", "Brass, bidri, and dhokra metal work."),
    ("Jewellery", "jewellery", "Traditional and tribal handcrafted jewellery."),
    ("Paintings & Art", "paintings-art", "Madhubani, Warli, and Pattachitra folk art."),
]

db = SessionLocal()
for name, slug, desc in CATEGORIES:
    if not db.query(Category).filter(Category.slug == slug).first():
        db.add(Category(name=name, slug=slug, description=desc))
db.commit()
db.close()
print(f"Seeded {len(CATEGORIES)} categories.")
