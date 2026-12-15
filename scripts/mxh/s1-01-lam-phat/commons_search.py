import json, sys, time, urllib.request, urllib.parse
UA = {"User-Agent": "so-tay-video/1.0 (educational video; contact via repo)"}
def api(params):
    q = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({**params, "format": "json"})
    return json.load(urllib.request.urlopen(urllib.request.Request(q, headers=UA), timeout=30))
for term in sys.argv[1:]:
    d = api({"action": "query", "generator": "search", "gsrsearch": f"filetype:bitmap {term}", "gsrnamespace": 6, "gsrlimit": 8,
             "prop": "imageinfo", "iiprop": "extmetadata|size", "iiextmetadatafilter": "LicenseShortName|Artist"})
    print("==", term)
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        art = m.get("Artist", {}).get("value", "")[:60].replace("\n", " ")
        print(f"  {p['title']} | {ii['width']}x{ii['height']} | {m.get('LicenseShortName',{}).get('value','')} | {art}")
    time.sleep(3.5)
