"""Package the simulator as a portable page with no build-time dependencies."""
from pathlib import Path
root=Path(__file__).resolve().parent
def read(name):
    return (root/name).read_text(encoding="utf-8")
html=read("index.html").replace('<link rel="stylesheet" href="style.css">','<style>\n'+read('style.css')+'</style>')
for script in ("data.js","app.js"):
    html=html.replace(f'<script src="{script}"></script>',"<script>\n"+read(script).replace("</script>","<\\/script>")+"\n</script>")
(root/"弈谱-S19阵容模拟器.html").write_text(html,encoding='utf-8')
