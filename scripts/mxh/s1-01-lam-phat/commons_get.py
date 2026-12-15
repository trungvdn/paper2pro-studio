import json, re, sys, time, urllib.request, urllib.parse, html
UA = {"User-Agent": "so-tay-video/1.0 (educational video)"}
out_dir = sys.argv[1]; pairs = sys.argv[2:]
src_path = f"{out_dir}/nguon-anh.json"
try: meta = json.load(open(src_path, encoding="utf-8"))
except FileNotFoundError: meta = {}
for i in range(0, len(pairs), 2):
    name, title = pairs[i], pairs[i+1]
    q = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"action":"query","titles":title,"prop":"imageinfo",
        "iiprop":"url|extmetadata","iiurlwidth":1400,"iiextmetadatafilter":"LicenseShortName|Artist","format":"json"})
    p = next(iter(json.load(urllib.request.urlopen(urllib.request.Request(q, headers=UA))) ["query"]["pages"].values()))
    ii = p["imageinfo"][0]; m = ii["extmetadata"]
    artist = html.unescape(re.sub(r"<[^>]+>", "", m.get("Artist",{}).get("value",""))).strip()
    time.sleep(3.5)
    data = urllib.request.urlopen(urllib.request.Request(ii["thumburl"], headers=UA)).read()
    open(f"{out_dir}/{name}.jpg","wb").write(data)
    meta[f"{name}.jpg"] = {"file": ii["descriptionurl"], "tac_gia": artist, "giay_phep": m["LicenseShortName"]["value"]}
    print(name, artist, m["LicenseShortName"]["value"], len(data))
    time.sleep(3.5)
json.dump(meta, open(src_path,"w",encoding="utf-8"), ensure_ascii=False, indent=1)
