"""Register Learn on the KBS hub host. Safe to rerun for the same origin."""
import json
import sqlite3
from pathlib import Path


origin = "https://learn.kbs-cloud.com"
app = {
    "id": "kbs-learn",
    "title": "KBS Learn",
    "developer": "KBS Cloud",
    "publisher": "KBS Cloud",
    "description": "Printable books, puzzles and student learning profiles.",
    "full_description": "Practice offline and optionally sync student progress through KBS Cloud.",
    "tags": ["Education"],
    "features": ["Offline practice", "Student profiles"],
    "systemRequirements": {"browser": "Modern web browser"},
    "prod_url": origin,
    "dev_url": "http://localhost:5173",
    "website": origin,
    "isOnline": True,
    "isMultiplayer": False,
    "isPublished": False,
    "google_scopes": "",
    "icon": "📚",
}
seed = "  await insertAppIfMissing(" + json.dumps(app, indent=4, ensure_ascii=True) + ");\n\n"
anchor = "  // 3. Seed Achievements"
sources = [Path(p) for p in (
    "/home/gemini/repos/kbs-cloud/kbs-cloud/db.cjs",
    "/servers/cloud/db.cjs",
    "/servers/dev/cloud/db.cjs",
)]
catalogs = [Path("/servers/cloud/hub.db"), Path("/servers/dev/cloud/hub.db")]
for source in sources:
    if source.exists() and source.read_text().count(anchor) != 1:
        raise ValueError(f"Unrecognized seed layout in {source}")
for catalog in catalogs:
    if not catalog.exists():
        continue
    with sqlite3.connect(catalog) as db:
        existing = db.execute("SELECT prod_url FROM apps WHERE id=?", (app["id"],)).fetchone()
        if existing and existing[0] != origin:
            raise ValueError(f"Client ID already in use in {catalog}")
        row = {k: app[k] for k in ("id", "title", "publisher", "developer", "description",
                                   "full_description", "prod_url", "dev_url", "website", "icon")}
        row.update(tags=json.dumps(app["tags"]), features=json.dumps(app["features"]),
                   system_requirements=json.dumps(app["systemRequirements"]),
                   is_online=1, is_multiplayer=0, is_published=0)
        fields = ", ".join(row)
        params = ", ".join("?" for _ in row)
        db.execute(f"INSERT INTO apps ({fields}, created_at, updated_at) "
                   f"VALUES ({params}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP) ON CONFLICT(id) DO NOTHING",
                   tuple(row.values()))
        print(catalog, db.execute("SELECT id, prod_url, dev_url FROM apps WHERE id=?", (app["id"],)).fetchone())
for source in sources:
    if source.exists():
        content = source.read_text()
        if app["id"] not in content:
            source.write_text(content.replace(anchor, seed + anchor))
        print("Verified seed:", source)
